// script.js

/* --- 1) kelid-e theme --- */
const themeBtn = document.querySelector('#theme-btn');

themeBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark');
});

/* --- 2) filter-e prozhe-ha --- */
const webProjects = ['کارت پروفایل', 'وبلاگ شخصی', 'صفحهٔ فرود محصول'];
const funProjects = ['گالری عکس', 'کارت تبریک'];

const allProjects = [];
for (const project of webProjects) {
  allProjects.push(project);
}
for (const project of funProjects) {
  allProjects.push(project);
}

const projectList = document.querySelector('#project-list');
const allBtn = document.querySelector('#all-btn');
const webBtn = document.querySelector('#web-btn');
const funBtn = document.querySelector('#fun-btn');

allBtn.addEventListener('click', function () {
  projectList.textContent = '';
  for (const project of allProjects) {
    const item = document.createElement('li');
    item.textContent = project;
    projectList.append(item);
  }
});

webBtn.addEventListener('click', function () {
  projectList.textContent = '';
  for (const project of webProjects) {
    const item = document.createElement('li');
    item.textContent = project;
    projectList.append(item);
  }
});

funBtn.addEventListener('click', function () {
  projectList.textContent = '';
  for (const project of funProjects) {
    const item = document.createElement('li');
    item.textContent = project;
    projectList.append(item);
  }
});

/* --- 3) bazkhord-e form --- */
const form = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name-input');
const formNote = document.querySelector('#form-note');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  if (nameInput.value === '') {
    formNote.textContent = 'اسمت را ننوشته‌ای — فرمِ خالی جایی نمی‌رود.';
    formNote.classList.add('error');
  } else {
    formNote.textContent = `ممنون ${nameInput.value}! فرمت بی‌نقص پر شده.`;
    formNote.classList.remove('error');
  }
});
