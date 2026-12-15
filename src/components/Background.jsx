import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { profileConfig } from '../data/profileConfig.js'
const STICKERS = ['bunny', 'teddy', 'daisy', 'cd', 'mp3', 'camera', 'heart', 'star', 'cloud']

const STICKER_SPOTS = [
  'top-[4%] left-[3%] w-24 sm:w-32',
  'top-[16%] right-[3%] w-20 sm:w-28',
  'top-[40%] left-[2%] w-16 sm:w-24',
  'top-[36%] right-[2%] w-16 sm:w-24',
  'bottom-[18%] left-[3%] w-16 sm:w-24',
  'bottom-[22%] right-[3%] w-20 sm:w-28',
  'bottom-[4%] left-[11%] w-14 sm:w-20',
  'bottom-[5%] right-[12%] w-14 sm:w-20',
  'top-[6%] left-[42%] w-14 sm:w-20',
]

export default function Background() {
  const canvasRef = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 50, damping: 18 })
  const sy = useSpring(my, { stiffness: 50, damping: 18 })
  const bgX = useTransform(sx, (v) => v * -16)
  const bgY = useTransform(sy, (v) => v * -12)

  useEffect(() => {
    const onMove = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [mx, my])

  // sao lấp lánh
  useEffect(() => {
    const cv = canvasRef.current
    const ctx = cv.getContext('2d')
    let stars = []
    let raf
    const resize = () => {
      cv.width = window.innerWidth
      cv.height = window.innerHeight
      stars = Array.from({ length: Math.min(120, window.innerWidth / 11) }, () => ({
        x: Math.random() * cv.width,
        y: Math.random() * cv.height,
        r: Math.random() * 1.7 + 0.5,
        p: Math.random() * Math.PI * 2,
        s: 0.008 + Math.random() * 0.02,
      }))
    }
    resize()
    window.addEventListener('resize', resize)
    const draw = () => {
      ctx.clearRect(0, 0, cv.width, cv.height)
      for (const s of stars) {
        s.p += s.s
        ctx.globalAlpha = 0.3 + Math.abs(Math.sin(s.p)) * 0.7
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, 7)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <>
      <motion.div
        className="fixed -inset-[3%] -z-30"
        style={{
          backgroundImage: `url(${profileConfig.background})`,
          backgroundSize: '460px auto',
          backgroundRepeat: 'repeat',
          x: bgX,
          y: bgY,
          scale: 1.06,
          filter: 'saturate(1.05)',
        }}
      />
      <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,255,255,0.25),transparent_55%)]" />
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 -z-10" />

      {profileConfig.stickers.map((src, i) => (
        <motion.img
          key={src}
          src={src}
          alt=""
          aria-hidden
          className={`pointer-events-none fixed z-0 hidden drop-shadow-[0_10px_18px_rgba(255,143,192,0.45)] min-[560px]:block ${STICKER_SPOTS[i]}`}
          animate={{ y: [0, -12, 0], rotate: [i % 2 ? 3 : -3, i % 2 ? -3 : 3, i % 2 ? 3 : -3] }}
          transition={{ duration: 3.6 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </>
  )
}
