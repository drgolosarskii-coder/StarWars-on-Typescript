import Home from './Home.tsx'
import AboutMe from './AboutMe.tsx'
import Contact from './Contact.tsx'
import StarWars from './StarWars.tsx'
import {navItems} from '../utils/constants.ts'
import {Route, Routes} from "react-router";
import ErrorPage from "./ErrorPage.tsx";

const Main = () => {
    const homePath = `/${navItems[0].toLocaleLowerCase()}`;
    const aboutPath = `/${navItems[1].toLocaleLowerCase()}`;
    const starWarsPath = `/${navItems[2].toLocaleLowerCase()}`;
    const contactPath = `/${navItems[3].toLocaleLowerCase()}`;

    return (
        <Routes>
            {[`/`, `/${navItems[0]}`, `/${navItems[0]}/:heroId`].map(path => <Route path={path} key={path} element={<Home/>}/>)}
            <Route path={`${aboutPath}/:heroId`} element={<AboutMe/>}/>
            <Route path={aboutPath} element={<AboutMe/>}/>
            <Route path={starWarsPath} element={<StarWars/>}/>
            <Route path={contactPath} element={<Contact/>}/>
            <Route path={'*'} element={<ErrorPage/>}/>
        </Routes>
    )
}
export default Main
