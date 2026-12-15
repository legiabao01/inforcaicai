import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Star } from 'lucide-react'
import { profileConfig } from '../data/profileConfig.js'
import SocialLinks from './SocialLinks.jsx'
import InfoWidgets from './InfoWidgets.jsx'
import MusicPlayer from './MusicPlayer.jsx'

function useTypewriter(text, start) {
  const [out, setOut] = useState('')
  useEffect(() => {
    if (!start) return
    let i = 0
    const id = setInterval(() => {
      i += 1
      setOut(text.slice(0, i))
      if (i >= text.length) clearInterval(id)
    }, 55)
    return () => clearInterval(id)
  }, [text, start])
  return out
}

export default function ProfileCard({ entered }) {
  const bio = useTypewriter(profileConfig.bio, entered)

  return (
    <motion.section
      initial={{ opacity: 0, y: 44, scale: 0.95, rotate: -1 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.1 }}
      whileHover={{ rotate: 0.4 }}
      className="relative w-full max-w-[920px] px-1 pt-5 pb-4 text-center sm:px-6 sm:pt-6"
    >

      <motion.div
        initial={{ scale: 0, rotate: -14 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 220, damping: 14 }}
        className="relative mx-auto h-[104px] w-[104px] sm:h-[124px] sm:w-[124px] rounded-full border-[3px] border-dashed border-pink-400 p-1.5"
      >
        <img
          src={profileConfig.avatar}
          alt={profileConfig.displayName}
          className="h-full w-full rounded-full object-cover"
        />
        <span
          title={profileConfig.status}
          className="absolute right-1.5 bottom-2 h-[22px] w-[22px] animate-pulse rounded-full border-[3.5px] border-white bg-[#3ddc84]"
        />
      </motion.div>

      <h1 className="mt-3.5 font-display text-[34px] sm:text-[42px] leading-none font-bold tracking-wide text-ink">
        {profileConfig.displayName} <span className="text-pastel-pink [-webkit-text-stroke:1.5px_#111827]">♡</span>
      </h1>
      <div className="mt-2 inline-block rounded-full bg-ink px-4 py-1 text-[15px] font-bold text-white shadow-[2.5px_2.5px_0_#ff8fc0]">{profileConfig.username}</div>
      <div className="mt-2 flex items-center justify-center gap-1.5 text-[13px] font-bold text-[#1d9e57]">
        <span className="h-2 w-2 rounded-full bg-[#3ddc84]" /> online ♡
      </div>
      <div aria-hidden className="mt-2 text-[13px] tracking-[6px] text-pink-400">✦ ♡ ✿ ♡ ✦</div>

      <p className="mx-auto mt-3 min-h-[24px] max-w-[330px] text-[14.5px] font-medium text-ink/80">
        {entered ? bio : profileConfig.bio}
        {entered && <span className="caret ml-0.5 text-baby-deep">|</span>}
      </p>

      <InfoWidgets />
      <SocialLinks />
      <MusicPlayer entered={entered} />
    </motion.section>
  )
}
