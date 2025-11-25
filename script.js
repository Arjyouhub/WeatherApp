const input = document.getElementById("text");
const btn = document.getElementById("btn");
const resultBox = document.getElementById("rslt");

btn.addEventListener("click", () => {
    const city = input.value.trim();

    if (city === "") {
        resultBox.innerHTML = "Enter a city name";

        return;
    }
       resultBox.innerHTML = "Loading...";
    const apiKey = "703b939a3cbcecb0d13c5d424d3389a4";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
    
    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            if (data.cod === "404") {
                resultBox.innerHTML = "City not found";
                return;
            }
      
            console.log(data);

            const temp = data.main.temp;
            const weather = data.weather[0].description;
            const wind = data.wind.speed;
            const cityName = data.name;
            const icon = data.weather[0].icon;
            const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
            });
            const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
            const humidity = data.main.humidity;

            resultBox.innerHTML = ` <div class="weather-box" >
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="weather icon">
    <h3>${cityName}</h3>
    <div class="temp">${temp}°C</div>
    <div class="desc">${weather}</div>
     <div class="meta">
            <div class="wind">Wind: ${wind} m/s</div>
            <div class="humidity">Humidity: ${humidity}%</div>
    </div>
    <div class="sun">
            <div>Sunrise: ${sunrise}</div>
            <div>Sunset: ${sunset}</div>
      </div>
    </div>`;
        })
        .catch((err) => {
            console.error("Fetch error:", err);
            resultBox.innerHTML = "Network error. Please check your connection.";
        });
});

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        btn.click();
    }
});
