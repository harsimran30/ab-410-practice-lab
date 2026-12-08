"use strict";

const reviewKey = "ab410-practice-lab.review.v1";
const dailyLimit = 5;
const cardById = new Map(reviewCards.map(card => [card.id, card]));
const ratings = ["missed", "guessed", "knew"];
function dayKey(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth()+1).padStart(2,"0"), String(date.getDate()).padStart(2,"0")].join("-");
}
function daysAfter(day, count) {
  const [year, month, date] = day.split("-").map(Number);
  return dayKey(new Date(year, month-1, date+count, 12));
}
function emptyReview() { return {active:false, day:"", slots:[], cards:{}}; }
function emptyCard() {
  return {due:"", priority:"", firstSeen:"", transferSeen:"", transferRating:"", done:"", streak:0};
}
function validReview(state) {
  const day = value => value === "" || typeof value === "string" && /^\d{4}-\d\d-\d\d$/.test(value) && daysAfter(value,0) === value;
  const rating = value => value === "" || ratings.includes(value);
  return state && typeof state.active === "boolean" && day(state.day) && Array.isArray(state.slots) &&
    state.slots.length <= dailyLimit && new Set(state.slots).size === state.slots.length && state.slots.every(id => cardById.has(id)) &&
    state.cards && typeof state.cards === "object" && !Array.isArray(state.cards) && Object.entries(state.cards).every(([id,r]) =>
      cardById.has(id) && r && [r.due,r.firstSeen,r.transferSeen,r.done].every(day) && rating(r.priority) && rating(r.transferRating) &&
      Number.isSafeInteger(r.streak) && r.streak >= 0);
}
function cardRecord(state, id) { return state.cards[id] || (state.cards[id] = emptyCard()); }
function addReview(state, id, rating, today) {
  const r = cardRecord(state,id);
  // A new miss should bring a spaced card forward, but never consume a second slot today.
  const difficult = rating === "guessed" || rating === "missed";
  if (r.done === today && !difficult) return;
  const due = r.done === today ? daysAfter(today,1) : today;
  if (!r.due || due < r.due) r.due = due;
  if (rating && (!r.priority || ratings.indexOf(rating) < ratings.indexOf(r.priority))) r.priority = rating;
  if (difficult) r.streak = 0;
}
function nextReview(state, today, missedIds) {
  if (state.day !== today) { state.day = today; state.slots = []; }
  const unfinished = state.slots.find(id => state.cards[id]?.done !== today);
  if (unfinished) return unfinished;
  if (state.slots.length >= dailyLimit) return null;
  function priority(id) {
    const r = state.cards[id];
    if (r?.priority === "missed" || !r?.firstSeen && missedIds.has(id)) return 0;
    if (r?.priority === "guessed") return 1;
    return r?.due || r?.firstSeen ? 2 : 3;
  }
  const eligible = reviewCards.filter(({id}) => !state.slots.includes(id) && !(state.cards[id]?.due > today));
  eligible.sort((a,b) => priority(a.id)-priority(b.id) ||
    (state.cards[a.id]?.due || "").localeCompare(state.cards[b.id]?.due || ""));
  if (!eligible.length) return null;
  const id = eligible[0].id;
  state.slots.push(id);
  return id;
}
function reviewPhase(r, today) {
  if (!r?.firstSeen || r.firstSeen >= today) return "prediction";
  if (!r.transferSeen || r.transferSeen === today && !r.transferRating) return "transfer";
  return "practice";
}
function exposeReview(state, id, today) {
  const r = cardRecord(state,id);
  const phase = reviewPhase(r,today);
  if (phase === "prediction" && !r.firstSeen) r.firstSeen = today;
  if (phase === "transfer" && !r.transferSeen) r.transferSeen = today;
}
function rateReview(state, id, rating, today) {
  const r = state.cards[id];
  if (state.day !== today || !state.slots.includes(id) || !r?.firstSeen || r.done === today || !ratings.includes(rating)) return false;
  if (reviewPhase(r,today) === "transfer" && r.transferSeen === today) r.transferRating = rating;
  r.streak = rating === "knew" ? r.streak+1 : 0;
  r.done = today;
  r.priority = rating;
  r.due = daysAfter(today, rating !== "knew" ? 1 : [3,7,14,30][Math.min(3,r.streak-1)]);
  return true;
}
