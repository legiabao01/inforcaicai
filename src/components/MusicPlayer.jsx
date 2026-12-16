import { useCallback, useEffect, useRef, useState } from 'react'
import { Pause, Play, SkipBack, SkipForward, Volume2, Music2 } from 'lucide-react'
import { profileConfig } from '../data/profileConfig.js'

const TRACKS = profileConfig.tracks
const thumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
const fmt = (s) => {
  if (!Number.isFinite(s) || s < 0) s = 0
  s = Math.floor(s)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export default function MusicPlayer({ entered }) {
  const playerRef = useRef(null)
  const hostRef = useRef(null)
  const seekingRef = useRef(false)
  const enteredRef = useRef(false)
  const interactedRef = useRef(false)
  const [current, setCurrent] = useState(0)
  const [labels, setLabels] = useState(TRACKS)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(80)
  const [audible, setAudible] = useState(false)

  const loadTrack = useCallback((index, autoplay = true) => {
    const next = ((index % TRACKS.length) + TRACKS.length) % TRACKS.length
    setCurrent(next)
    setTime(0)
    setDuration(0)
    const p = playerRef.current
    if (p?.loadVideoById) {
      if (autoplay && enteredRef.current) p.loadVideoById(TRACKS[next].id)
      else p.cueVideoById(TRACKS[next].id)
    }
  }, [])

  // Khởi tạo YouTube IFrame API (ẩn video, chỉ lấy tiếng)
  useEffect(() => {
    let cancelled = false
    const create = () => {
      if (cancelled || playerRef.current || !hostRef.current) return
      playerRef.current = new window.YT.Player(hostRef.current, {
        videoId: TRACKS[0].id,
        width: 240, height: 135,
        playerVars: { autoplay: 0, mute: 1, playsinline: 1, rel: 0, enablejsapi: 1, origin: window.location.origin },
        events: {
          onReady: (e) => {
            e.target.setVolume(80)
            if (interactedRef.current) e.target.unMute?.()
            else e.target.mute?.()
            if (enteredRef.current) e.target.playVideo()
          },
          onStateChange: (e) => {
            setPlaying(e.data === window.YT.PlayerState.PLAYING)
            if (e.data === window.YT.PlayerState.ENDED) {
              setCurrent((c) => {
                const next = (c + 1) % TRACKS.length
                playerRef.current?.loadVideoById(TRACKS[next].id)
                return next
              })
            }
            // Lấy tên bài thật từ YouTube để hiển thị đúng
            try {
              const d = e.target.getVideoData?.()
              if (d?.title) {
                setLabels((prev) =>
                  prev.map((t) =>
                    t.id === d.video_id
                      ? { ...t, title: d.title.replace(/\s*\(Official.*$/i, ''), artist: d.author || t.artist }
                      : t,
                  ),
                )
              }
            } catch { /* giữ nhãn trong config */ }
          },
        },
      })
    }
    if (window.YT?.Player) create()
    else {
      const prev = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => { prev?.(); create() }
      if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
        const tag = document.createElement('script')
        tag.src = 'https://www.youtube.com/iframe_api'
        document.head.appendChild(tag)
      }
    }
    return () => { cancelled = true }
  }, [])

  // Click-to-enter xong thì bắt đầu phát
  useEffect(() => {
    enteredRef.current = entered
    if (!entered) return
    let timer
    const unmute = () => {
      interactedRef.current = true
      let tries = 0
      clearInterval(timer)
      timer = setInterval(() => {
        const p = playerRef.current
        tries += 1
        if (p?.playVideo) {
          p.unMute?.()
          p.setVolume?.(80)
          p.playVideo()
          if (p.isMuted && !p.isMuted()) {
            setAudible(true)
            clearInterval(timer)
          }
        }
        if (tries > 20) clearInterval(timer)
      }, 300)
    }
    unmute()
    const events = ['pointerdown', 'touchstart', 'keydown']
    events.forEach((ev) => window.addEventListener(ev, unmute))
    return () => {
      clearInterval(timer)
      events.forEach((ev) => window.removeEventListener(ev, unmute))
    }
  }, [entered])

  // Cập nhật thanh tiến trình
  useEffect(() => {
    const id = setInterval(() => {
      const p = playerRef.current
      if (!p?.getDuration || seekingRef.current) return
      const d = p.getDuration()
      if (d > 0) {
        setDuration(d)
        setTime(p.getCurrentTime())
      }
    }, 400)
    return () => clearInterval(id)
  }, [])

  const track = labels[current]
  const progress = duration ? (time / duration) * 100 : 0
  const longTitle = `${track.title} — ${track.artist}`.length > 30

  return (
    <section aria-label="music player" className="mt-5 rounded-3xl border-[2.5px] border-ink bg-white/85 p-3.5 sm:mt-6 sm:p-4 text-left shadow-[4px_4px_0_#111827]">
      <div ref={hostRef} className="pointer-events-none fixed right-0 bottom-0 -z-10 h-[135px] w-[240px] opacity-[0.01]" aria-hidden />

      {!audible && (
        <div className="mb-3 animate-pulse rounded-full border-2 border-ink bg-pastel-pink px-3 py-1 text-center text-[12px] font-bold shadow-[2.5px_2.5px_0_#111827]">
          ♡ chạm vào trang để bật tiếng nè ♡
        </div>
      )}
      <div className="flex items-center gap-3.5">
        <div className="relative h-14 w-14 flex-none sm:h-16 sm:w-16">
          <img
            src={current === 0 ? '/cd.png' : thumb(track.id)}
            alt=""
            className={`h-14 w-14 rounded-full sm:h-16 sm:w-16 border-[2.5px] border-ink object-cover shadow-[3px_3px_0_#111827] ${playing ? 'spin-disc' : ''}`}
          />
          <span className="absolute top-1/2 left-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-white" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1 text-[10.5px] font-bold tracking-[2px] text-baby-deep uppercase">
            <Music2 size={12} strokeWidth={2.6} /> now playing
          </div>
          <div className="overflow-hidden font-display text-[15px] sm:text-[17px] leading-snug font-semibold">
            <span className={longTitle ? 'marquee-track' : 'block truncate'}>
              {track.title}
              {longTitle && <span className="opacity-50"> — {track.artist} ♡ {track.title} — {track.artist}</span>}
            </span>
          </div>
          <div className="truncate text-[12.5px] opacity-65">{track.artist}</div>
        </div>
        <div className="flex h-[18px] flex-none items-end gap-[3px]" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="w-1 rounded bg-baby-deep transition-all duration-300"
              style={{ height: playing ? `${8 + ((i * 7) % 11)}px` : '4px' }}
            />
          ))}
        </div>
      </div>

      <div className="mt-3.5 flex items-center gap-2.5 text-[11.5px] font-medium tabular-nums">
        <span>{fmt(time)}</span>
        <input
          type="range"
          aria-label="seek"
          className="flex-1"
          min="0"
          max="100"
          step="0.1"
          value={progress}
          style={{ '--fill': `${progress}%` }}
          onChange={(e) => {
            seekingRef.current = true
            setTime((Number(e.target.value) / 100) * duration)
          }}
          onPointerUp={(e) => {
            if (duration) playerRef.current?.seekTo((Number(e.target.value) / 100) * duration, true)
            seekingRef.current = false
          }}
        />
        <span>{fmt(duration)}</span>
      </div>

      <div className="mt-3 flex items-center justify-center gap-3.5">
        <button
          onClick={() => loadTrack(current - 1)}
          aria-label="previous track"
          className="grid h-11 w-11 place-items-center rounded-full border-[2.5px] border-ink bg-white shadow-[3px_3px_0_#111827] transition hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#111827]"
        >
          <SkipBack size={19} fill="currentColor" />
        </button>
        <button
          onClick={() => { const pl = playerRef.current; if (playing) pl?.pauseVideo(); else { pl?.unMute?.(); pl?.setVolume?.(80); pl?.playVideo(); setAudible(true) } }}
          aria-label="play / pause"
          className="grid h-[58px] w-[58px] place-items-center rounded-full border-[2.5px] border-ink bg-baby shadow-[3.5px_3.5px_0_#111827] transition hover:-translate-y-0.5 hover:bg-baby-deep hover:text-white active:translate-y-0.5 active:shadow-[1px_1px_0_#111827]"
        >
          {playing ? <Pause size={25} fill="currentColor" /> : <Play size={25} fill="currentColor" className="ml-0.5" />}
        </button>
        <button
          onClick={() => loadTrack(current + 1)}
          aria-label="next track"
          className="grid h-11 w-11 place-items-center rounded-full border-[2.5px] border-ink bg-white shadow-[3px_3px_0_#111827] transition hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#111827]"
        >
          <SkipForward size={19} fill="currentColor" />
        </button>
        <div className="ml-1 flex items-center gap-1.5">
          <Volume2 size={19} />
          <input
            type="range"
            aria-label="volume"
            className="w-16 sm:w-[74px]"
            min="0"
            max="100"
            value={volume}
            style={{ '--fill': `${volume}%` }}
            onChange={(e) => {
              setVolume(Number(e.target.value))
              interactedRef.current = true
              playerRef.current?.unMute?.()
              playerRef.current?.setVolume(Number(e.target.value))
              setAudible(true)
            }}
          />
        </div>
      </div>

      <div className="mt-3.5 grid gap-1.5">
        {labels.map((t, i) => (
          <button
            key={t.id}
            onClick={() => loadTrack(i)}
            className={`flex w-full min-w-0 items-center gap-2.5 overflow-hidden rounded-2xl border-2 px-2.5 py-1.5 text-left text-[13px] font-semibold transition ${
              i === current ? 'border-ink bg-baby/60' : 'border-transparent bg-ink/[0.045] hover:bg-baby/35'
            }`}
          >
            <img src={thumb(t.id)} alt="" className="h-8 w-8 flex-none rounded-[9px] border-2 border-ink object-cover" />
            <span className="min-w-0 flex-1 truncate">
              {String(i + 1).padStart(2, '0')} · {t.title} — {t.artist}
            </span>
            {i === current && playing && <span className="ml-auto flex-none text-baby-deep">♪</span>}
          </button>
        ))}
      </div>
    </section>
  )
}
