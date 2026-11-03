// script.js
const form = document.querySelector('.signup-form');
const nameInput = document.querySelector('#name');
const feedback = document.querySelector('.feedback');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  if (nameInput.value === '') {
    feedback.textContent = 'اسمت را ننوشته‌ای! اول اسمت را بنویس.';
    feedback.classList.add('error');
  } else {
    feedback.textContent = `خوش آمدی، ${nameInput.value}! عضویتت ثبت شد.`;
    feedback.classList.remove('error');
  }
});
