import { motion } from 'framer-motion'
import { profileConfig } from '../data/profileConfig.js'

export default function InfoWidgets() {
  const widgets = profileConfig.widgets.filter((w) => w.value?.trim())
  if (!widgets.length) return null

  return (
    <div className="mt-5 grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2 text-left">
      {widgets.map((w, i) => (
        <motion.div
          key={w.label}
          initial={{ opacity: 0, y: 14, rotate: i % 2 ? 2 : -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: 0.75 + i * 0.08, type: 'spring', stiffness: 280, damping: 16 }}
          whileHover={{ y: -3, rotate: i % 2 ? 1 : -1 }}
          className={`rounded-[20px] border-2 border-ink px-3.5 py-2.5 shadow-[3px_3px_0_#111827] ${
            i === 0 ? 'min-[480px]:col-span-2' : ''
          }`}
          style={{ background: i === 0 ? '#ffffff' : w.color }}
        >
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="rounded-full border-[1.5px] border-ink/60 bg-white px-2.5 py-0.5 text-[12px] font-bold">{w.label}</span>
            <span className="text-[13.5px] font-semibold">{w.value}</span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
