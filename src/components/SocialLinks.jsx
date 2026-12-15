import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { profileConfig } from '../data/profileConfig.js'

const ICONS = {
  instagram: (
    <path d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1-3.2 0-3.6 0-4.8-.1-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 4 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.9A6.1 6.1 0 1 0 18.1 12 6.1 6.1 0 0 0 12 5.9zm0 10.1A4 4 0 1 1 16 12a4 4 0 0 1-4 4zm7.8-10.4a1.4 1.4 0 1 1-2.9 0 1.4 1.4 0 0 1 2.9 0z" />
  ),
  facebook: (
    <path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3v-3.5h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z" />
  ),
  threads: (
    <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221Z" />
  ),
}

const TILE_BG = {
  instagram: 'bg-[linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)]',
  facebook: 'bg-[linear-gradient(160deg,#3b9bff,#1168e0)]',
  threads: 'bg-[linear-gradient(160deg,#3a3f4a,#05070c)]',
}
const TILE_BADGE = { instagram: '♡', facebook: '★', threads: '✦' }

export default function SocialLinks() {
  return (
    <>
    <nav aria-label="social links" className="mt-5 grid grid-cols-3 gap-2 sm:gap-2.5">
      {profileConfig.socials
        .filter((s) => s.url)
        .map((s, i) => (
          <motion.a
            key={s.id}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            title={s.label}
            initial={{ opacity: 0, y: 16, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: 0.55 + i * 0.12, type: 'spring', stiffness: 260, damping: 16 }}
            whileHover={{ y: -5, rotate: -5, scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className={`flex flex-col items-center gap-1 rounded-[19px] border-[2.5px] border-ink bg-white px-2 py-3 text-ink shadow-[3.5px_3.5px_0_#111827] transition-colors hover:bg-baby/40`}
          >
            <span className={`relative grid h-10 w-10 sm:h-12 sm:w-12 place-items-center rounded-[16px] border-2 border-ink text-white shadow-[2.5px_2.5px_0_#111827] ${TILE_BG[s.id] || 'bg-baby'}`}>
              <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden>
                {ICONS[s.id]}
              </svg>
              <span aria-hidden className="absolute -top-2 -right-2 grid h-5 w-5 rotate-12 place-items-center rounded-full border-2 border-ink bg-butter text-[10px] leading-none text-ink">
                {TILE_BADGE[s.id]}
              </span>
            </span>
            <span className="text-[12px] leading-tight font-bold sm:text-[13px]">{s.label}</span>
            <span className="max-w-full truncate text-[11px] leading-tight opacity-60">
              {s.id === 'facebook' ? 'Lê Gia Bảo' : '@_embow.10'}
            </span>
          </motion.a>
        ))}
    </nav>
    <motion.a
      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profileConfig.email}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.95, type: 'spring', stiffness: 260, damping: 16 }}
      whileHover={{ y: -3, rotate: -0.6 }}
      whileTap={{ scale: 0.98 }}
      className="mt-2.5 flex items-center justify-center gap-2.5 rounded-[19px] border-[2.5px] border-ink bg-white px-4 py-3 shadow-[3.5px_3.5px_0_#111827] transition-colors hover:bg-baby/40"
    >
      <span className="relative grid h-10 w-10 flex-none place-items-center rounded-[13px] border-2 border-ink bg-[linear-gradient(160deg,#ffb6d9,#ff8fc0)] text-white shadow-[2.5px_2.5px_0_#111827]">
        <Mail size={20} strokeWidth={2.6} />
        <span aria-hidden className="absolute -top-2 -right-2 grid h-5 w-5 rotate-12 place-items-center rounded-full border-2 border-ink bg-butter text-[10px] leading-none text-ink">♡</span>
      </span>
      <span className="text-left leading-tight">
        <span className="block text-[13px] font-bold">Email</span>
        <span className="block text-[12.5px] font-semibold opacity-65">{profileConfig.email}</span>
      </span>
    </motion.a>
    </>
  )
}
