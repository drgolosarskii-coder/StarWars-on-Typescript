import { useState } from 'react'
import Header from './components/Header.tsx'
import Main from './components/Main.tsx'
import Footer from './components/Footer.tsx'
import { defaultHero, type HeroName } from './utils/constants.ts'
import { ChangePageContext } from './utils/context.ts'

function App() {
  const [hero, setHero] = useState<HeroName>(defaultHero)

  return (
    <div className="w-full px-4">
      <ChangePageContext value={{hero, ChangeHero: setHero }}>
        <Header />
        <Main />
        <Footer />
      </ChangePageContext>
    </div>
  )
}

export default App
