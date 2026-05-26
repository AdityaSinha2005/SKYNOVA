import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState(null);

    let updateInfo = (info) => {
        setWeatherInfo(info);
    }

    return (
        <div style={{textAlign: 'center'}}>
            <h1>Weather App by @Aditya</h1>
            <SearchBox updateInfo={updateInfo} />
            {weatherInfo && <InfoBox info={weatherInfo} />}
        </div>
    );
}
