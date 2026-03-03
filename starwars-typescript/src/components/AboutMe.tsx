import { useEffect, useState } from 'react'
import { ABOUT_ME_FIELDS, base_url, type AboutMeFieldKey } from '../utils/constants.ts'

type AboutMeData = Record<AboutMeFieldKey, string>

const ABOUT_ME_KEY = 'about_me'
const ABOUT_ME_TS_KEY = 'about_me_ts'
const MONTH_MS = 2_592_000_000

const parseCachedAboutMe = (): AboutMeData | null => {
  const raw = localStorage.getItem(ABOUT_ME_KEY)

  if (!raw) {
    return null
  }

  try {
    return JSON.parse(raw) as AboutMeData
  } catch {
    return null
  }
}

const AboutMe = () => {
  const [aboutMe, setAboutMe] = useState<AboutMeData | null>(parseCachedAboutMe)

  useEffect(() => {
    const timestamp = localStorage.getItem(ABOUT_ME_TS_KEY)
    const isExpired = !timestamp || Date.now() - Number(timestamp) > MONTH_MS

    if (!aboutMe || isExpired) {
      fetch(`${base_url}/v1/peoples/1`)
        .then((res) => res.json() as Promise<AboutMeData>)
        .then((data) => {
          setAboutMe(data)
          localStorage.setItem(ABOUT_ME_KEY, JSON.stringify(data))
          localStorage.setItem(ABOUT_ME_TS_KEY, String(Date.now()))
        })
    }
  }, [aboutMe])

  if (!aboutMe) return <div>Loading...</div>

  return (
    <div className="text-center text-6xl text-amber-400">
      {ABOUT_ME_FIELDS.map(({ label, key }) => (
        <div key={key}>
          {label}: {aboutMe[key]}
        </div>
      ))}
    </div>
  )
}

export default AboutMe
