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
  processWweatherData();
});


async function getWeatherInfo() {
  try {
    const location = retrieveInformation();

    const geoApi = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${location}&count=1`);
    const geoResponse = await geoApi.json();
    const gRData = geoResponse.results[0];
    // console.log(gRData.name,gRData.latitude,gRData.longitude);
    const longitude = gRData.longitude;
    const latitude = gRData.latitude;

    const weaApi = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
    const weaResponse = await weaApi.json();
    const wRData1 = weaResponse.current_weather;



    // console.log(weaResponse);
    // console.log(wRData1);
    // console.log(gRData);
    return{gRData,wRData1}

  } catch (error) {
    console.error(error)
  }
};

async function processWweatherData () {
  const data = await getWeatherInfo();
  console.log(data.gRData,data.wRData1);
  const gRData = data.gRData;
  const wRData1 = data.wRData1;

  

  const temperature = wRData1.temperature;
  const windSpeed = wRData1.windspeed;
  const weathercode = wRData1.weathercode;
  console.log({
    temperature,
    windSpeed,
    weathercode,
  });
};
