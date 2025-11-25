const input = document.getElementById("text")
const btn = document.getElementById("btn")
const resultBox = document.getElementById("rslt")

btn.addEventListener("click" , ()=>{
  const city = input.value.trim()

  if(city === ""){
    resultBox.innerHTML = "Enter a city name"

    return;
  }
 

  const apiKey = "703b939a3cbcecb0d13c5d424d3389a4"
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`
   
  fetch(url)
  .then((res)=>res.json())
  .then((data)=>{
    if(data.cod === "404"){
      resultBox.innerHTML = "City not found"
      return;
    }
     resultBox.innerHTML = "Loading..."
   console.log(data);
   
    const temp = data.main.temp
    const weather = data.weather[0].description
    const wind = data.wind.speed
    const cityName = data.name
    const icon = data.weather[0].icon

    resultBox.innerHTML = ` <div class="weather-box" >
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="weather icon">
    <h3>${cityName}</h3>
    <div class="temp">${temp}°C</div>
    <div class="desc>${weather} ${icon}</div>
    <div class="wind>${wind} m/s</div>
    </div>`
  })
})