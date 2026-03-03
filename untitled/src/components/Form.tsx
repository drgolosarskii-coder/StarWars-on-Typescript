import type {SubmitEvent} from "react";

interface Props {
    getWeather: (city: string) => void
}

const Form = ({getWeather}: Props) => {

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const city = e.currentTarget!.city.value.trim()
        getWeather(city)
    }
    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name={`city`}/>
            <button type="submit">Get Weather</button>
        </form>
    )
}
export default Form;