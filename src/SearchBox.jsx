import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css'
import { useState } from 'react';
export default function SearchBox({updateInfo})
{
  let [city, setCity] = useState("");
  let [error, setError]=useState("");
  const API_URL="https://api.openweathermap.org/data/2.5/weather";
  const API_KEY="c01e40c34b934886eddba84a6cf86ab0";

  let getWeatherInfo = async()=>{

    try{
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();
        console.log(jsonResponse);

        if(jsonResponse.cod === "404" || jsonResponse.cod === 404 ||!jsonResponse.main)
        {
            throw new Error("City not found");
        }
        let result ={
            city: jsonResponse.name,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelsLike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description
        }
        setError("");
        return result;
    }

    catch(err)
    {
        console.log(err);
        setError("No such place in our free API");
        return null;
    }
}
    let handleChange = (evt) => {
        setCity(evt.target.value);
    }

    let handleSubmit = async (evt) => {
    evt.preventDefault();

    console.log(city);
    let weatherData = await getWeatherInfo();
    if(weatherData)
    {
        updateInfo(weatherData);
         setCity("");
    }
}

    return (
        <div className="SearchBox">
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" value={city} onChange={handleChange} required />
                <br></br>
                <br></br>
                <Button variant="contained" type="submit">
                    Search
                </Button>
                <p style={{color:"red"}}>{error}</p>
            </form>

        </div>
    );
}
       