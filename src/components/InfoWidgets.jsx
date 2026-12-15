import { motion } from 'framer-motion'
import { profileConfig } from '../data/profileConfig.js'

export default function InfoWidgets() {
  const widgets = profileConfig.widgets.filter((w) => w.value?.trim())
  if (!widgets.length) return null

  return (
    <div className="mt-5 grid grid-cols-2 gap-2.5 text-left">
      {widgets.map((w, i) => (
        <motion.div
          key={w.label}
          initial={{ opacity: 0, y: 14, rotate: i % 2 ? 2 : -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: 0.75 + i * 0.08, type: 'spring', stiffness: 280, damping: 16 }}
          whileHover={{ y: -3, rotate: i % 2 ? 1 : -1 }}
          className={`rounded-2xl border-2 border-ink px-3.5 py-2.5 shadow-[3px_3px_0_#111827] ${
            i === 0 ? 'col-span-2' : ''
          }`}
          style={{ background: w.color }}
        >
          <div className="text-[13px] font-bold">{w.label}</div>
          <div className="truncate text-[13px] font-medium text-ink/70">{w.value}</div>
        </motion.div>
      ))}
    </div>
  )
}
