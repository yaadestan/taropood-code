// script.js
const skills = ['HTML', 'CSS', 'flexbox', 'grid'];

const list = document.querySelector('#skills-list');

for (const skill of skills) {
  const item = document.createElement('li');
  item.textContent = skill;
  list.append(item);
}

const form = document.querySelector('#skill-form');
const input = document.querySelector('#skill-input');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  if (input.value !== '') {
    skills.push(input.value);
    input.value = '';

    /* aval list ra khali kon, bad hame ra az no besaz */
    list.textContent = '';
    for (const skill of skills) {
      const item = document.createElement('li');
      item.textContent = skill;
      list.append(item);
    }
  }
});
