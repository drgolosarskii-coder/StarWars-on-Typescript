import {useContext} from "react";
import {ChangePageContext} from "../utils/context.ts";
import {characters} from "../utils/constants.ts";

const Hero = () => {
    const {hero} = useContext(ChangePageContext)
    return (
        <section className="float-left w-1/4 mt-2 mr-4">
            <img className="w-full shadow-hero" src={characters[hero].img} alt={characters[hero].name}/>
        </section>
    )
}

export default Hero;