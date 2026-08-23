import { html } from 'webpack';
import './style.css';

console.log('webpack is working');


function retrieveInformation (){
  const input = document.querySelector('.main-box-input');
  const inputValue ='lagos';
  // console.log(inputValue);
  return inputValue;
}
const searchButton = document.querySelector('.main-box-button');
searchButton.addEventListener('click',() => {
  renderWeatherPage();
});


async function getWeatherInfo() {
  try {
    const location = retrieveInformation();

    const geoApi = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${location}&count=1`);
    const geoResponse = await geoApi.json();
    const gRData = geoResponse.results[0];

    const longitude = gRData.longitude;
    const latitude = gRData.latitude;

    const weaApi = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
    const weaResponse = await weaApi.json();
    const wRData1 = weaResponse.current_weather;

    return{gRData,wRData1}

  } catch (error) {
    console.error(error)
  }
};

async function processWweatherData () {
  const data = await getWeatherInfo();
  // console.log(data.gRData,data.wRData1);
  const gRData = data.gRData;
  const wRData1 = data.wRData1;

  const temperature = wRData1.temperature;
  const windSpeed = wRData1.windspeed;
  const weathercode = wRData1.weathercode;
  return{
    temperature,
    windSpeed,
    weathercode,
  };
};

async function renderWeatherPage () {
  const results = await processWweatherData();
  console.log(results);
  
  let html="";
  html+=`
    <div class="main-info">
      <span>${results.temperature}</span>
      <span>${results.windSpeed}</span>
      <span>${results.weathercode}</span>
    </div>
    `
  const weatherInformation = document.querySelector('.js-WeatherInfo');
  const info = document.createElement('div');
  info.innerHTML= html;
  weatherInformation.append(info);
};



