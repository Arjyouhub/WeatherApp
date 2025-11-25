const input = document.getElementById("text")
const btn = document.getElementById("btn")
const resultBox  = document.getElementById("rslt")

btn.addEventListener("click" , ()=>{
  const city = input.value.trim()

  if(city === ""){
    resultBox.innerHTML = "Enter a city name"
    return;
  }

  resultBox.innerHTML =  "Loading...."
  const apiKey = "703b939a3cbcecb0d13c5d424d3389a4"
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

  fetch(url)
  .then((res)=>res.json())
  .then((data)=>{
    console.log(data);
    
    if(data.cod === "404"){
      resultBox.innerHTML = "City not found"
      return;
    }
    const temp = data.main.temp
    const weather = data.weather[0].description
    const cityName = data.name
    const wind = data.wind.speed

    resultBox.innerHTML = `${cityName} <br> <br>
    temperature ${temp}\u00B0C <br> <br>
    ${weather} <br> <br>
    wind speed ${wind}`
  }).catch(()=>{
    resultBox.innerHTML = "Network error"
  })

})

input.addEventListener("keypress" , (e)=>{
  if(e.key === "Enter"){
    btn.click()
  }
})