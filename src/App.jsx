import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Background from './components/Background.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import ProfileCard from './components/ProfileCard.jsx'
import ViewCounter from './components/ViewCounter.jsx'
import { profileConfig } from './data/profileConfig.js'

export default function App() {
  const [entered, setEntered] = useState(false)

  return (
    <div className="relative min-h-dvh">
      <Background />
      <CustomCursor />
      <ViewCounter />

      <main className="relative z-10 flex min-h-dvh flex-col items-center justify-center gap-3.5 px-4 py-7">
        <ProfileCard entered={entered} />
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center text-xs font-medium text-ink/70"
        >
          ♡ {profileConfig.username} — made with pink gingham &amp; magnetic love ♡
        </motion.footer>
      </main>
      <AnimatePresence>
        {!entered && (
          <motion.button
            key="enter"
            onClick={() => setEntered(true)}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(6px)' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center gap-4 bg-pink-200/40 backdrop-blur-[14px]"
            aria-label="click to enter"
          >
            <motion.img
              src="/stickers/pig.png"
              alt=""
              draggable={false}
              animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-32 rounded-full border-4 border-pink-300 shadow-[0_14px_30px_rgba(255,143,192,0.55)]"
            />
            <motion.span
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="font-display text-[clamp(24px,5vw,36px)] font-bold text-ink [text-shadow:0_2px_0_#fff,0_6px_22px_rgba(255,143,192,0.7)]"
            >
              click to enter ♡
            </motion.span>
            <span className="rounded-full bg-ink px-4 py-1 text-[13px] font-bold tracking-[2px] text-white uppercase">
              {profileConfig.username}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  )
}
