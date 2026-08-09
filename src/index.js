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
}

const weatherDescriptions = {
0:	"Clear sky",
1:	"Mainly clear",
2:	"Partly cloudy",
3:	"Overcast",
45:	"Foggy",
48:	"Icy fog",
51:	"Light drizzle",
53:	"Moderate drizzle",
55:	"Heavy drizzle",
61:	"Slight rain",
63:	"Moderate rain",
65: "Heavy rain",
71:	"Slight snow",
73:	"Moderate snow",
75:	"Heavy snow",
80:	"Slight showers",
81:	"Moderate showers",
82:	"Heavy showers",
95:	"Thunderstorm",
96:	"Thunderstorm with hail",
99:	"Thunderstorm with heavy hail",
};