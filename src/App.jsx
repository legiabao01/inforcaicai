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
          ♡ {profileConfig.username} — made with baby blue &amp; stars ♡
        </motion.footer>
      </main>

    </div>
  )
}
