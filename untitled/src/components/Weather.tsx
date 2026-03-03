import type {WeatherInfo} from "../utils/types";
interface  Props {
    massage: string,
    weather: WeatherInfo
}

const Weather = ({weather, massage}: Props) => {
    if (massage) {
        return (
            <div className={`error`}>{massage}</div>
        )
    } else {
    return (
        <div className={`infoWeath`}>
            <p>Location: {weather.country}, {weather.city}</p>
            <p>Temperature: {weather.temperature}</p>
            <p>Pressure: {weather.pressure}</p>
            <p>Sunset: {weather.sunset?.toLocaleTimeString()}</p>
        </div>
    )
}}

export default Weather;