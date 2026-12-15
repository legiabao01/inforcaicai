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
      className="relative w-full max-w-[760px] px-4 pt-6 pb-4 text-center sm:px-6"
    >
      <span className="absolute top-4 -left-2 z-10 -rotate-8 rounded-full border-2 border-ink bg-butter px-2.5 py-0.5 font-display text-xs font-semibold shadow-[2.5px_2.5px_0_#111827]">
        ★ est. 10
      </span>
      <span className="absolute -right-2 bottom-40 z-10 rotate-7 rounded-full border-2 border-ink bg-pastel-pink px-2.5 py-0.5 font-display text-xs font-semibold shadow-[2.5px_2.5px_0_#111827]">
        magnetic ♡
      </span>

      <motion.div
        initial={{ scale: 0, rotate: -14 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 220, damping: 14 }}
        className="relative mx-auto h-[118px] w-[118px] rounded-full bg-[conic-gradient(from_210deg,#a9ddf5,#fff,#ffb6d9,#a9ddf5)] p-1 shadow-[0_12px_30px_rgba(2,14,34,0.35)]"
      >
        <img
          src={profileConfig.avatar}
          alt={profileConfig.displayName}
          className="h-full w-full rounded-full border-[3px] border-white object-cover"
        />
        <span
          title={profileConfig.status}
          className="absolute right-1.5 bottom-2 h-[22px] w-[22px] animate-pulse rounded-full border-[3.5px] border-white bg-[#3ddc84]"
        />
        <Star size={20} fill="#fff0a6" className="absolute -top-1 -left-2 -rotate-12 text-ink" />
        <Sparkles size={18} className="absolute -right-2.5 top-2 rotate-12 text-baby-deep" />
      </motion.div>

      <h1 className="mt-3.5 font-display text-[42px] leading-none font-bold tracking-wide text-ink">
        {profileConfig.displayName} <span className="text-pastel-pink [-webkit-text-stroke:1.5px_#111827]">♡</span>
      </h1>
      <div className="mt-1.5 text-[15px] font-bold text-baby-deep">{profileConfig.username}</div>
      <div className="mt-1 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink/70 bg-mint/70 px-2.5 py-px text-[11px] font-semibold">
        <span className="h-1.5 w-1.5 rounded-full bg-[#1d9e57]" />
        {profileConfig.status}
      </div>

      <p className="mx-auto mt-3 min-h-[24px] max-w-[330px] text-[14.5px] font-medium text-ink/80">
        {entered ? bio : profileConfig.bio}
        {entered && <span className="caret ml-0.5 text-baby-deep">|</span>}
      </p>

      <SocialLinks />
      <InfoWidgets />
      <MusicPlayer entered={entered} />
    </motion.section>
  )
}
