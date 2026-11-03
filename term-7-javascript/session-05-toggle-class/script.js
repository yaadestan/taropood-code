// script.js
const lightSwitch = document.querySelector('.light-switch');
const body = document.querySelector('body');

lightSwitch.addEventListener('click', function () {
  body.classList.toggle('night');
});
