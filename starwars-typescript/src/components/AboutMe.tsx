import {characters, defaultHero, period_month, type HeroName} from "../utils/constants.ts";
import {useContext, useEffect, useState} from "react";
import {useParams} from "react-router";
import ErrorPage from "./ErrorPage.tsx";
import {ChangePageContext} from "../utils/context.ts";

type HeroInfo = {
    name: string
    gender: string
    birth_year: string
    height: string
    mass: string
    hair_color: string
    skin_color: string
    eye_color: string
};

type HeroCache = {
    payload: HeroInfo
    timestamp: number
};

const AboutMe = () => {
    const {ChangeHero} = useContext(ChangePageContext)
    const {heroId = defaultHero} = useParams();
    const isKnownHero = heroId in characters;
    const [hero, setHero] = useState<HeroInfo | null>(() => {
        const cachedHero = localStorage.getItem(heroId);
        if (!cachedHero) {
            return null;
        }

        const parsedHero = JSON.parse(cachedHero) as HeroCache;
        if ((Date.now() - parsedHero.timestamp) < period_month) {
            return parsedHero.payload;
        }

        return null;
    });

    useEffect(() => {
        if (!isKnownHero) {
            return;
        }
        ChangeHero(heroId as HeroName)
        if (!hero) {
            fetch(`${characters[heroId as keyof typeof characters].url}`)
                .then(response => response.json())
                .then((data: HeroInfo) => {
                    const info: HeroInfo = {
                        name: data.name,
                        gender: data.gender,
                        birth_year: data.birth_year,
                        height: data.height,
                        mass: data.mass,
                        hair_color: data.hair_color,
                        skin_color: data.skin_color,
                        eye_color: data.eye_color
                    }
                    setHero(info);
                    localStorage.setItem(heroId, JSON.stringify({
                        payload: info,
                        timestamp: Date.now()
                    }));
                });
        }
    }, [ChangeHero, hero, heroId, isKnownHero])

    return isKnownHero ? (
        <>
            {(!!hero) &&
                <div className={'text-3xl text-justify tracking-widest leading-14 ml-8'}>
                    {Object.entries(hero).map(([key, value]) => <p key={key}>
                        <span className={'text-3xl capitalize'}>{key.replace('_', ' ')}</span>: {value}
                    </p>)}
                </div>
            }
        </>
    ) : <ErrorPage/>
}

export default AboutMe;
