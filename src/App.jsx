import { useState } from "react";
import "./App.css"
function App(){
  const[city,setCity]=useState("");
  const[weather,setWeather]=useState(null);

  const fetchweather=async()=>{
    if(city.trim()==="")return;
    const apiKey="1b0911a49d102b3659d7238ce89e3952";
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const res=await fetch(url);
    const data=await res.json();
    setWeather(data);
  } 
  return(
    <>
    <h1>Weather App</h1>
    <div>
     <input type="text" value={city} placeholder="Enter City Name" style={{backgroundColor:"black",padding:5,color:"white",height:35, width:"full"}}  onChange={(e)=>setCity(e.target.value)} />
     <button onClick={fetchweather} style={{backgroundColor:"red",color:"white"}}>Click Me</button>
</div>
     {weather && weather.main ?(
      <div>
        <h2>{weather.name}</h2>
        <h2>{weather.main.temp}°C</h2>
        <h2>Humidity: {weather.main.humidity}%</h2>
        <h2>Wind Speed: {weather.wind.speed}m/s</h2>
        <h3>{weather.weather[0].description}</h3>
      </div>
     ):weather && weather.cod==="404" ?(
      <h2>City not found</h2>
     ):null}
     <p>Made By Shatrudhan ❤️ </p>
    </>
  )
}
export default App