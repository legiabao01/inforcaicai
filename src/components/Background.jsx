import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { profileConfig } from '../data/profileConfig.js'
import { teddySticker, daisySticker, unicornSticker, starSticker, cdPlushSticker, cameraSticker, mp3Sticker } from '../data/stickers.js'

const DEMO_STICKERS = [
  { src: '/stickers/pig.png', cls: 'top-4 left-2 min-[560px]:top-6 min-[560px]:left-[3%] min-[560px]:w-24 sm:w-32', round: true, mobile: true },
  { src: '/stickers/bow.png', cls: 'top-10 left-[13%] w-20 sm:w-28' },
  { src: starSticker, cls: 'top-14 right-[19%] w-12 sm:w-16' },
  { src: unicornSticker, cls: 'top-3 right-2 min-[560px]:top-4 min-[560px]:right-[7%] min-[560px]:w-24 sm:w-36 drop-shadow-[0_0_14px_rgba(255,110,185,0.8)]', mobile: true },
  { src: teddySticker, cls: 'top-24 right-[1.5%] w-20 sm:w-28' },
  { src: daisySticker, cls: 'top-[430px] left-[2%] w-16 sm:w-24' },
  { src: cdPlushSticker, cls: 'top-[520px] right-[1.5%] w-16 sm:w-24' },
  { src: cameraSticker, cls: 'bottom-[300px] left-[2%] w-16 sm:w-24' },
  { src: mp3Sticker, cls: 'bottom-[300px] right-[2%] w-14 sm:w-20' },
  { src: '/stickers/illit-heart.png', cls: 'bottom-8 left-[2%] w-20 sm:w-28 opacity-90' },
  { src: '/stickers/strawberry.png', cls: 'bottom-6 right-2 min-[560px]:bottom-10 min-[560px]:right-[2%] min-[560px]:w-16 sm:w-24', mobile: true },
]
const STICKERS = ['bunny', 'teddy', 'daisy', 'cd', 'mp3', 'camera', 'heart', 'star', 'cloud']


function Sticker({ src, cls, round, mobile, i, sx, sy }) {
  const depth = 10 + (i % 4) * 7
  const x = useTransform(sx, (v) => v * depth)
  const y = useTransform(sy, (v) => v * depth * 0.7)
  return (
    <motion.div style={{ x, y }} className={`pointer-events-none absolute ${mobile ? 'block w-16 opacity-90 min-[560px]:opacity-100' : 'hidden min-[560px]:block'} ${cls}`}>
      <motion.img
        src={src}
        alt=""
        aria-hidden
        draggable={false}
        className={`w-full drop-shadow-[0_10px_18px_rgba(255,143,192,0.35)] ${round ? 'aspect-square rounded-full border-4 border-pink-300 object-cover shadow-[0_10px_24px_rgba(255,143,192,0.5)]' : ''}`}
        animate={{ y: [0, -11, 0], rotate: [i % 2 ? 3 : -3, i % 2 ? -3 : 3, i % 2 ? 3 : -3] }}
        transition={{ duration: 3.8 + i * 0.45, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
  )
}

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
      {DEMO_STICKERS.map(({ src, cls, round, mobile }, i) => (
        <Sticker key={src} src={src} cls={cls} round={round} mobile={mobile} i={i} sx={sx} sy={sy} />
      ))}
      </div>
    </>
  )
}
