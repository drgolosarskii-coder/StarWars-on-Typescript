import Navigation from "./Navigation.tsx";
import {useContext} from "react";
import {ChangePageContext} from "../utils/context.ts";
import {characters} from "../utils/constants.ts";

const Header = () => {
    const {hero} = useContext(ChangePageContext);
    return (
        <header className="rounded-t-3xl bg-gray">
            <Navigation/>
            <h1 className="text-right text-4xl py-4">{characters[hero as keyof typeof characters].name}</h1>
        </header>
    )
}

export default Header;
