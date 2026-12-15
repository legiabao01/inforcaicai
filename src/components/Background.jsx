import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { profileConfig } from '../data/profileConfig.js'
import { teddySticker, daisySticker, unicornSticker, starSticker, cdPlushSticker, bunnySticker, heartSticker } from '../data/stickers.js'

const DEMO_STICKERS = [
  { src: '/stickers/pig.png', cls: 'top-[3%] left-[3%] w-24 sm:w-32 rounded-full border-4 border-pink-300 shadow-[0_10px_24px_rgba(255,143,192,0.5)]' },
  { src: '/stickers/bow.png', cls: 'top-[5%] left-[13%] w-20 sm:w-28' },
  { src: starSticker, cls: 'top-[6%] right-[19%] w-12 sm:w-16' },
  { src: unicornSticker, cls: 'top-[2%] right-[7%] w-24 sm:w-36 drop-shadow-[0_0_14px_rgba(255,110,185,0.8)]' },
  { src: teddySticker, cls: 'top-[5%] right-[1.5%] w-20 sm:w-28' },
  { src: daisySticker, cls: 'top-[42%] left-[2%] w-16 sm:w-24' },
  { src: cdPlushSticker, cls: 'top-[48%] right-[1.5%] w-16 sm:w-24' },
  { src: bunnySticker, cls: 'bottom-[6%] left-[2%] w-20 sm:w-28' },
  { src: heartSticker, cls: 'bottom-[8%] right-[3%] w-16 sm:w-24' },
  { src: '/stickers/strawberry.png', cls: 'bottom-[24%] right-[2%] w-14 sm:w-20' },
]
const STICKERS = ['bunny', 'teddy', 'daisy', 'cd', 'mp3', 'camera', 'heart', 'star', 'cloud']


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

      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {DEMO_STICKERS.map(({ src, cls }, i) => (
        <motion.img
          key={src}
          src={src}
          alt=""
          aria-hidden
          draggable={false}
          className={`pointer-events-none absolute hidden drop-shadow-[0_10px_18px_rgba(255,143,192,0.35)] min-[560px]:block ${cls}`}
          animate={{ y: [0, -5, 0], rotate: i % 2 ? 2 : -2 }}
          transition={{ duration: 5 + i * 0.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      </div>
    </>
  )
}
