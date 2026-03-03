import { useEffect, useState } from 'react'
import { base_url } from '../utils/constants.ts'

type FilmResponse = {
  opening_crawl: string
}

const OPENING_CRAWL_KEY = 'opening_crawl'

const OpeningCrawl = () => {
  const [openingCrawl, setOpeningCrawl] = useState<string | null>(() => {
    return sessionStorage.getItem(OPENING_CRAWL_KEY)
  })

  useEffect(() => {
    if (!openingCrawl) {
      const episode = Math.floor(Math.random() * 6) + 1

      fetch(`${base_url}/v1/films/${episode}`)
        .then((res) => res.json() as Promise<FilmResponse>)
        .then((data) => {
          setOpeningCrawl(data.opening_crawl)
          sessionStorage.setItem(OPENING_CRAWL_KEY, data.opening_crawl)
        })
        .catch(() => setOpeningCrawl('Error loading opening crawl'))
    }
  }, [openingCrawl])

  return <p className="text-3xl text-justify leading-normal tracking-widest">{openingCrawl}</p>
}

export default OpeningCrawl
