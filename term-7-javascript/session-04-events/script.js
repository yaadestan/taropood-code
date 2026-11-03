// script.js
const button = document.querySelector('.magic-button');
const message = document.querySelector('.message');

button.addEventListener('click', function () {
  message.textContent = 'کلیک شنیده شد! این کار JavaScript بود.';
});

const colors = document.querySelector('.colors');
const which = document.querySelector('.which');

colors.addEventListener('click', function (event) {
  which.textContent = `روی «${event.target.textContent}» کلیک کردی.`;
});
