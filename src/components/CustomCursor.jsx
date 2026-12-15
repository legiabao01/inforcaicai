import { useEffect, useRef } from 'react'

// Vệt sao lấp lánh theo chuột (chỉ desktop có chuột thật)
export default function CustomCursor() {
  const ref = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const cv = ref.current
    const ctx = cv.getContext('2d')
    let sparks = []
    let raf
    let last = 0

    const resize = () => {
      cv.width = window.innerWidth
      cv.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const onMove = (e) => {
      const now = performance.now()
      if (now - last < 45) return
      last = now
      sparks.push({
        x: e.clientX + (Math.random() * 14 - 7),
        y: e.clientY + (Math.random() * 14 - 7),
        life: 1,
        rot: Math.random() * Math.PI,
      })
      if (sparks.length > 40) sparks.shift()
    }
    const onDown = (e) => {
      for (let i = 0; i < 16; i++) {
        const a = Math.random() * Math.PI * 2
        const v = 0.8 + Math.random() * 2.6
        sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.6, life: 1, rot: a })
      }
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerdown', onDown)

    const draw = () => {
      ctx.clearRect(0, 0, cv.width, cv.height)
      sparks = sparks.filter((p) => p.life > 0)
      for (const p of sparks) {
        p.x += p.vx || 0
        p.y += (p.vy || 0) + 0.35
        p.life -= 0.03
        ctx.globalAlpha = Math.max(p.life, 0)
        ctx.fillStyle = '#a9ddf5'
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot + p.life * 2)
        const s = 5 * p.life + 1
        ctx.fillRect(-s, -1.3, s * 2, 2.6)
        ctx.fillRect(-1.3, -s, 2.6, s * 2)
        ctx.restore()
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [])

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-40" aria-hidden />
}
