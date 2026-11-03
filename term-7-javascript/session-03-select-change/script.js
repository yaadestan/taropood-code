// script.js — kart-e zende
const title = document.querySelector(".card__title");
console.log(title.textContent);

title.textContent = "کارتِ زنده";

const writer = "JavaScript";
const status = document.querySelector(".card__status");
status.textContent = `این متن را ${writer} نوشت، نه HTML.`;

const card = document.querySelector(".card");
card.classList.add("highlight");
status.style.color = "#1b7a43";
