import Form from "./Form.tsx"
import Weather from "./Weather.tsx"
import {useState} from "react";
import {api_key, baseURL} from "../utils/constants.ts";
import type {WeatherInfo} from "../utils/types";

const Data = () => {
    const [weatherInfo, setWeatherInfo] = useState<WeatherInfo>({} as WeatherInfo);
    const [massage, setMassage] = useState(`Enter city name`);

    const getWeather = (city: string) => {
        fetch(`${baseURL}?q=${city}&appid=${api_key}&units=metric`)
            .then(res => res.json())
            .then(data => {
                setWeatherInfo({
                    country: data.sys.country,
                    city: data.name,
                    temperature: data.main.temp,
                    pressure: data.main.pressure,
                    sunset: new Date(data.sys.sunset * 1000)

                })
                setMassage(``)
            })
            .catch(err => {
                console.log(err)
                setMassage(`Enter correct city name`)
            })
    }
    return (
        <div>
            <Form getWeather={getWeather}/>
            <Weather weather={weatherInfo} massage={massage}/>
        </div>
    )
}

export default Data;