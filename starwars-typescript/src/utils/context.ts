import { createContext, type Dispatch, type SetStateAction } from 'react'
import { defaultHero, type HeroName } from './constants.ts'

export type ChangePageContextValue = {
  hero: HeroName
  ChangeHero: Dispatch<SetStateAction<HeroName>>
}

const defaultContextValue: ChangePageContextValue = {
  hero: defaultHero,
  ChangeHero: (() => undefined) as Dispatch<SetStateAction<HeroName>>,
}

export const ChangePageContext = createContext<ChangePageContextValue>(defaultContextValue)
