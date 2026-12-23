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
    if(inputValue === "" || isNaN(inputValue) === false){
        alert("Enter Your Valid Location");
    }else{
        cityName.textContent = inputValue;
        fetch("https://api.open-meteo.com/v1/forecast?latitude=28.61&longitude=77.20&current=temperature_2m,relative_humidity_2m,wind_speed_10m,apparent_temperature,weather_code&utm_source=chatgpt.com")
            .then(response => response.json())
            .then(data => {
                temperature.textContent = data.current.temperature_2m+"°C";
                weatherCondition.textContent = data.current.weather_code;
                let weatherCode = data.current.weather_code;
                    if(weatherCode === 0){
                        weatherCondition.textContent = "Clear Sky";
                    }
                    else if(weatherCode === 1){
                        weatherCondition.textContent = "Mainly Clear";
                    }
                    else if(weatherCode === 2){
                        weatherCondition.textContent = "Partly Cloudy";
                    }
                    else if(weatherCode === 3){
                        weatherCondition.textContent = "Overcast";
                    }
                    else if(weatherCode === 45 || weatherCode === 48){
                        weatherCondition.textContent = "Fog";
                    }
                    else if(weatherCode >= 51 && weatherCode <= 55){
                        weatherCondition.textContent = "Drizzle";
                    }
                    else if(weatherCode >= 61 && weatherCode <= 65){
                        weatherCondition.textContent = "Rain";
                    }
                    else if(weatherCode >= 71 && weatherCode <= 75){
                        weatherCondition.textContent = "Snow";
                    }
                    else if(weatherCode === 95){
                        weatherCondition.textContent = "Thunderstorm";
                    }
                    else{
                        weatherCondition.textContent = "Unknown Weather";
                    }
                humidity.textContent = data.current.relative_humidity_2m +" %";    
                windSpeed.textContent = data.current.wind_speed_10m +" Km/h";
                feelsLike.textContent = data.current.apparent_temperature +" °C";
                });
    }
    cityInput.value = "";
});
cityInput.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        searchBtn.click();
    }
});