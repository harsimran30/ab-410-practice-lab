const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = name => fs.readFileSync(path.join(__dirname,"..",name),"utf8");
const api = vm.runInNewContext(["objectives.js","casebook.js","review-cards.js","review-schedule.js"].map(read).join("\n") +
  "\n;({skills,caseBank,reviewCards,reviewLinks,cardById,emptyReview,addReview,nextReview,exposeReview,rateReview,reviewPhase,validReview,daysAfter,dayKey})");
const today = "2026-12-31", tomorrow = "2027-01-01";
const next = (s,d=today,misses=[]) => api.nextReview(s,d,new Set(misses));
const rate = (s,id,v,d=today) => { api.exposeReview(s,id,d); assert.ok(api.rateReview(s,id,v,d)); };

test("three original pairs per objective and an explicit bridge for every bank position", () => {
  const html = read("index.html");
  const original = JSON.parse(html.match(/id="bank">([\s\S]*?)<\/script>/)[1]);
  const skills = html.match(/const originalSkills="([^"]+)"/)[1].split(" ");
  const bank = original.map((q,i) => ({...q,skill:skills[i]})).concat(api.caseBank);
  assert.equal(bank.length,90);
  assert.equal(api.reviewLinks.length,bank.length);
  assert.equal(api.cardById.size,21);
  assert.equal(api.reviewCards.length,21);
  for (const skill of Object.keys(api.skills)) assert.equal(api.reviewCards.filter(c=>c.skill===skill).length,3);
  for (const [id,bridge] of api.reviewLinks) { assert.ok(api.cardById.has(id)); assert.ok(bridge.trim()); }
  for (const c of api.reviewCards) {
    assert.ok([c.prediction,c.why,c.instead,c.transfer,c.check,c.changed,c.source].every(Boolean));
    assert.notEqual(c.prediction,c.transfer);
  }
  const q8 = bank.map((q,i)=>({q,i})).filter(({q})=>q.skill==="data")[7];
  assert.ok(q8.q.refs.some(ref => ref.includes("date-time")), "The date-behavior question still links to the dates review card");
  assert.equal(api.reviewLinks[q8.i][0],"dates");
});

test("misses and guesses precede new cards; refresh, re-add and date rollover respect five slots", () => {
  let s = api.emptyReview();
  api.addReview(s,"scope","guessed",today);
  assert.equal(next(s,today,["input"]),"input");
  rate(s,"input","missed");
  assert.equal(next(s),"scope");
  s = JSON.parse(JSON.stringify(s));
  assert.ok(api.validReview(s));
  assert.equal(next(s),"scope");
  rate(s,"scope","guessed");
  for (let i=0;i<3;i++) rate(s,next(s),"knew");
  api.addReview(s,"input","missed",today);
  api.addReview(s,"stage","guessed",today);
  assert.equal(next(s),null);
  assert.equal(s.slots.length,5);
  assert.equal(next(s,tomorrow),"input");
  assert.equal(s.slots.length,1);
  assert.equal(s.cards.scope.due,tomorrow);
  assert.equal(s.cards.dates.due,"2027-01-03");
});

test("exposure without a rating is not a delayed success; repeated practice cannot rewrite a first check", () => {
  const s = api.emptyReview(), id = next(s);
  api.exposeReview(s,id,today);
  const r = s.cards[id];
  assert.equal(r.transferRating,"");
  assert.equal(api.reviewPhase(r,today),"prediction");
  rate(s,id,"guessed");
  assert.equal(next(s,tomorrow),id);
  assert.equal(api.reviewPhase(r,tomorrow),"transfer");
  api.exposeReview(s,id,tomorrow);
  assert.equal(r.transferRating,"");
  rate(s,id,"guessed",tomorrow);
  assert.equal(r.transferRating,"guessed");
  assert.ok(!api.rateReview(s,id,"knew",tomorrow));
  const later = r.due;
  assert.equal(next(s,later),id);
  assert.equal(api.reviewPhase(r,later),"practice");
  rate(s,id,"knew",later);
  assert.equal(r.transferRating,"guessed");
  assert.equal(r.due,api.daysAfter(later,3));
  const laterStill = r.due;
  assert.equal(next(s,laterStill),id);
  rate(s,id,"knew",laterStill);
  assert.equal(r.due,api.daysAfter(laterStill,7));
});

test("local calendar arithmetic handles short months and daylight-saving transitions", () => {
  for (const [from,to] of [["2028-02-28","2028-02-29"],["2028-02-29","2028-03-01"],["2026-03-08","2026-03-09"],["2026-11-01","2026-11-02"]])
    assert.equal(api.daysAfter(from,1),to);
  assert.equal(api.dayKey(new Date(2026,0,3,23,59)),"2026-01-03");
});
