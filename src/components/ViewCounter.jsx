import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Eye } from 'lucide-react'
import { profileConfig } from '../data/profileConfig.js'

// Đếm lượt xem thật bằng Abacus API (miễn phí, không cần key/backend).
// Mỗi phiên trình duyệt chỉ +1 một lần, tải lại trang trong phiên không đếm thêm.
export default function ViewCounter() {
  const [views, setViews] = useState(null)

  useEffect(() => {
    const { namespace, key } = profileConfig.counter
    const flag = `embow-counted-${namespace}-${key}`
    let action = 'hit'
    try {
      if (sessionStorage.getItem(flag)) action = 'get'
      else sessionStorage.setItem(flag, '1')
    } catch { /* sessionStorage bị chặn thì vẫn đếm */ }

    fetch(`https://abacus.jasoncameron.dev/${action}/${namespace}/${key}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((d) => { if (Number.isFinite(d?.value)) setViews(d.value) })
      .catch(() => { /* lỗi mạng: ẩn bộ đếm, không hiện số giả */ })
  }, [])

  if (views === null) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: -16, rotate: 4 }}
      animate={{ opacity: 1, y: 0, rotate: 2 }}
      transition={{ delay: 0.4, type: 'spring', stiffness: 240, damping: 15 }}
      className="fixed top-3 right-3 sm:top-4 sm:right-4 z-30 flex items-center gap-1.5 rounded-full border-2 border-ink bg-white/90 px-2.5 py-1 text-[12px] sm:px-3 sm:py-1.5 sm:text-[13px] font-bold shadow-[3px_3px_0_#111827] backdrop-blur"
      title="lượt xem trang"
    >
      <Eye size={16} strokeWidth={2.6} className="text-baby-deep" />
      {views.toLocaleString('vi-VN')}
      <span className="font-semibold opacity-55">views</span>
    </motion.div>
  )
}
