"use strict";

function readReview() {
  try {
    const raw = localStorage.getItem(reviewKey);
    if (raw === null) return emptyReview();
    const state = JSON.parse(raw);
    if (validReview(state)) return state;
    notice("The saved review schedule is incompatible. Starting a fresh review queue; study and exam records are unchanged.");
  } catch {
    notice("The review schedule could not be read. You can still review in this tab.");
  }
  return emptyReview();
}
let reviewState = readReview(), displayedId = null, displayedDay = "", midnightTimer;
function saveReview() {
  try { localStorage.setItem(reviewKey,JSON.stringify(reviewState)); }
  catch { notice("The review schedule cannot be saved in this browser. Keep this tab open to retain it."); }
}
function renderConceptLink(i, status) {
  const [id,bridge] = reviewLinks[i];
  $("linkedConcept").textContent = "Related concept: "+cardById.get(id).title;
  $("conceptBridge").textContent = bridge;
  $("confidenceLabel").hidden = status !== "correct";
  $("confidence").value = "";
  $("addConcept").disabled = status === "correct";
  $("addStatus").textContent = "";
}
$("confidence").onchange = () => { $("addConcept").disabled = !$("confidence").value; $("addStatus").textContent = ""; };
$("addConcept").onclick = () => {
  const i = session.index, st = status(i);
  if (reviewState.active || pending() || st === "open") return;
  const rating = st === "correct" ? $("confidence").value : st === "revealed" ? "" : "missed";
  if (st === "correct" && !ratings.includes(rating)) return;
  const id = reviewLinks[i][0], today = dayKey();
  addReview(reviewState,id,rating,today);
  saveReview();
  $("addConcept").disabled = true;
  const r = reviewState.cards[id];
  $("addStatus").textContent = r.done === today ? `Already reviewed today. Next due ${r.due}.` :
    "Added to Review today. If today's five slots are full, it stays due for a later day.";
};
function missedConcepts() {
  const missed = new Set();
  for (const [i,a] of db.study.items.entries()) {
    if (a.state === "graded" && a.pick !== bank[i].key) missed.add(reviewLinks[i][0]);
  }
  if (db.exam?.submitted) for (const i of db.exam.ids) {
    if (db.exam.items[i].pick !== bank[i].key) missed.add(reviewLinks[i][0]);
  }
  return missed;
}
function reviewCounts() {
  const records = Object.values(reviewState.cards);
  $("dailyCount").textContent = `${records.filter(r => r.done === reviewState.day).length} of ${dailyLimit} daily slots completed`;
  $("exposureCount").textContent = `${records.filter(r => r.firstSeen).length} of ${reviewCards.length} concept explanations seen`;
  $("transferCount").textContent = `First delayed checks (self-rated): ${["knew","guessed","missed"].map(v =>
    `${records.filter(r => r.transferRating === v).length} ${v === "knew" ? "knew why" : v}`).join(" / ")}`;
}
function renderDaily() {
  const today = dayKey(), oldDay = reviewState.day, oldSlots = reviewState.slots.length;
  const id = nextReview(reviewState,today,missedConcepts());
  if (oldDay !== today || oldSlots !== reviewState.slots.length) saveReview();
  const same = id === displayedId && today === displayedDay;
  displayedId = id;
  displayedDay = today;
  reviewCounts();
  $("predictArea").hidden = !id;
  if (!same) {
    $("prediction").value = "";
    $("cardBack").hidden = true;
    $("cardTitle").textContent = $("cardReason").textContent = $("cardAlternative").textContent = "";
    $("cardSource").removeAttribute("href");
  }
  if (!id) {
    $("cardBack").hidden = true;
    $("dailyPosition").textContent = "Review today";
    $("dailyTitle").textContent = "You're caught up for today";
    $("dailyObjective").textContent = "";
    const due = Object.values(reviewState.cards).map(r => r.due).filter(d => d > today).sort()[0];
    $("dailyQuestion").textContent = reviewState.slots.length === dailyLimit ?
      "Five concepts is today's limit. Anything else due stays in the queue for tomorrow." :
      due ? `Your next scheduled review is ${due}.` : "There are no concepts due.";
  } else {
    const card = cardById.get(id), r = reviewState.cards[id], phase = reviewPhase(r,today);
    $("dailyPosition").textContent = `Review today / card ${reviewState.slots.indexOf(id)+1} of up to ${dailyLimit}`;
    $("dailyTitle").textContent = {prediction:"Predict the outcome",transfer:"Apply it to a new scenario",practice:"Revisit the decision"}[phase];
    $("dailyObjective").textContent = skills[card.skill][1];
    $("dailyQuestion").textContent = phase === "prediction" ? card.prediction : card.transfer;
    // Resuming an already exposed scenario must not present it as a new blind check.
    if (r?.firstSeen === today || r?.transferSeen === today || same && !$("cardBack").hidden) showCardBack(card,phase);
    else $("showReason").hidden = $("prediction").readOnly = false;
  }
  clearTimeout(midnightTimer);
  const midnight = new Date();
  midnight.setHours(24,0,0,0);
  midnightTimer = setTimeout(() => { if (reviewState.active) renderDaily(); }, Math.max(1,midnight-Date.now()));
}
function showCardBack(card, phase) {
  $("cardTitle").textContent = card.title;
  $("cardReason").textContent = phase === "prediction" ? card.why : card.check;
  $("cardAlternative").textContent = phase === "prediction" ? card.instead : card.changed;
  $("cardSource").href = learnUrl(card.source);
  $("cardBack").hidden = false;
  $("showReason").hidden = $("prediction").readOnly = true;
}
function currentCard() {
  if (!reviewState.active || !displayedId) return false;
  if (dayKey() !== displayedDay || !reviewState.slots.includes(displayedId) || reviewState.cards[displayedId]?.done === displayedDay) {
    renderDaily(); return false;
  }
  return true;
}
$("showReason").onclick = () => {
  if (!currentCard()) return;
  const phase = reviewPhase(reviewState.cards[displayedId],displayedDay);
  exposeReview(reviewState,displayedId,displayedDay);
  saveReview(); showCardBack(cardById.get(displayedId),phase); reviewCounts(); $("cardTitle").focus();
};
for (const b of $("rateCard").querySelectorAll("button")) b.onclick = () => {
  if (!currentCard() || $("cardBack").hidden) return;
  if (rateReview(reviewState,displayedId,b.dataset.rating,displayedDay)) { saveReview(); renderDaily(); focusTop("dailyTitle"); }
};
$("dailyMode").onclick = () => { reviewState.active = true; saveReview(); render(); focusTop("dailyTitle"); };
window.addEventListener("storage", event => {
  if (event.key !== reviewKey) return;
  const active = reviewState.active;
  reviewState = readReview();
  reviewState.active = active;
  if (active) renderDaily();
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && reviewState.active && displayedDay !== dayKey()) renderDaily();
});
if (location.hash === "#study") {
  history.replaceState(history.state, "", location.href.split("#")[0]);
  mode("study");
} else {
  refreshFilters();
  render();
}
