import { createContext, type Dispatch, type SetStateAction } from 'react'
import { navItems, type PageName } from './constants.ts'

export type ChangePageContextValue = {
  page: PageName
  setPage: Dispatch<SetStateAction<PageName>>
}

const defaultContextValue: ChangePageContextValue = {
  page: navItems[0],
  setPage: (() => undefined) as Dispatch<SetStateAction<PageName>>,
}

export const ChangePageContext = createContext<ChangePageContextValue>(defaultContextValue)
