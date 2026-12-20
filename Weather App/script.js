let cityInput = document.getElementById("cityInput");
let searchBtn = document.getElementById("searchBtn");
let cityName = document.getElementById("cityName");
let temperature = document.getElementById("temperature");
let weatherCondition = document.getElementById("weatherCondition");
let humidity = document.getElementById("humidity");
let windSpeed = document.getElementById("windSpeed");
let feelsLike = document.getElementById("feelsLike");

searchBtn.addEventListener("click", function(){
    let inputValue = cityInput.value.trim();
    if(inputValue === ""){
        alert("Enter Your Location");
    }else{
        cityName.textContent = inputValue;
    }
    cityInput.value = "";
});