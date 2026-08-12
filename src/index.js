import './style.css';

console.log('webpack is working');


function retrieveInformation (){
  const input = document.querySelector('.main-box-input');
  const inputValue = input.value;
  console.log(inputValue);
  return inputValue;
}
const searchButton = document.querySelector('.main-box-button');
searchButton.addEventListener('click',getWeatherInfo);


async function getWeatherInfo() {
  try {
    const location = retrieveInformation();

    const geoApi = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${location}&count=1`);
    const geoResponse = await geoApi.json();
    const gRData = geoResponse.results[0];
    console.log(gRData.name,gRData.latitude,gRData.longitude);
    const longitude = gRData.longitude;
    const latitude = gRData.latitude;

    const weaApi = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
    const weaResponse = await weaApi.json();
    const wRData1 = weaResponse.current_weather;

    const temperature = wRData1[2];
    const windSpeed = wRData1[3];

    console.log(weaResponse);
    console.log(wRData1);
  } catch (error) {
    console.error(error)
  }
};

