"use strict";

const category = document.getElementById("category");
const search = document.getElementById("search");
const library = document.getElementById("library");
const groups = [];
const total = Object.values(flashcards).flat().length;

function node(tag, text, className) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) el.className = className;
  return el;
}

function makeCard({title, explanation, example, source}) {
  const card = document.createElement("article");
  const details = document.createElement("details");
  const summary = node("summary", "Worked example");
  summary.setAttribute("aria-label", `Worked example: ${title}`);
  const link = node("a", "Read on Microsoft Learn");
  link.href = "https://learn.microsoft.com/en-us/" + source;
  link.setAttribute("aria-label", `Read on Microsoft Learn: ${title}`);
  details.append(summary, node("p", example), link);
  card.append(node("h3", title), node("p", explanation), details);
  return {card, text: `${title} ${explanation} ${example}`.toLowerCase()};
}

category.add(new Option(`All categories (${total})`, "all"));
domains.forEach((domain, index) => {
  const options = document.createElement("optgroup");
  options.label = domain;
  category.append(options);
  for (const [key, [domainIndex, label]] of Object.entries(skills)) {
    if (domainIndex !== index) continue;
    const cards = flashcards[key].map(makeCard);
    options.append(new Option(`${label} (${cards.length})`, key));
    const section = node("section", "", "group");
    const heading = node("h2", label);
    const grid = node("div", "", "cards");
    grid.append(...cards.map(item => item.card));
    section.append(node("p", domain, "domain"), heading, grid);
    library.append(section);
    groups.push({key, label, section, heading, cards});
  }
});

function filterCards() {
  const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let matches = 0;
  for (const {key, label, section, heading, cards} of groups) {
    let visible = 0;
    for (const {card, text} of cards) {
      card.hidden = (category.value !== "all" && category.value !== key) || !terms.every(term => text.includes(term));
      if (!card.hidden) visible++;
    }
    heading.textContent = `${label} (${visible})`;
    section.hidden = !visible;
    matches += visible;
  }
  document.getElementById("count").textContent = `Showing ${matches} of ${total} flashcards`;
  document.getElementById("empty").hidden = matches !== 0;
}

category.addEventListener("change", filterCards);
search.addEventListener("input", filterCards);
document.getElementById("clear").addEventListener("click", () => {
  category.value = "all";
  search.value = "";
  filterCards();
  search.focus();
});
if (location.protocol === "file:") document.getElementById("back").href = "../index.html";
document.querySelector(".filters").hidden = false;
filterCards();
