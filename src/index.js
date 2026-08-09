import './style.css';

console.log('webpack is working');


function retrieveInformation (){
  const input = document.querySelector('.main-box-input');
  const inputValue = input.value;
  console.log(inputValue);
}
const searchButton = document.querySelector('.main-box-button');
searchButton.addEventListener('click',retrieveInformation);

