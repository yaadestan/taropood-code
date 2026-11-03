// script.js
const updateBtn = document.querySelector('#update-btn');
const weatherLine = document.querySelector('#weather-line');

const url = 'https://api.open-meteo.com/v1/forecast?latitude=35.69&longitude=51.39&current_weather=true';

updateBtn.addEventListener('click', async function () {
  try {
    const res = await fetch(url);

    if (res.ok) {
      const data = await res.json();
      const weather = data.current_weather;
      weatherLine.textContent = `دمای الان: ${weather.temperature} درجه — باد: ${weather.windspeed} کیلومتر بر ساعت`;
    } else {
      weatherLine.textContent = 'سرور جواب داد، ولی نه جوابی که می‌خواستیم. بعداً دوباره امتحان کن.';
    }
  } catch (error) {
    console.log(error);
    weatherLine.textContent = 'دسترسی به اینترنت نیست یا سرور در دسترس نیست — صفحه سرِ جایش است، بعداً دوباره امتحان کن.';
  }
});
