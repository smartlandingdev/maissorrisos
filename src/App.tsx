import { useEffect, useState } from 'react'
import './App.css'
import logoImg from './assets/logo.png'
import douotraImg from './assets/doutora.png'
import referenciaImg from './assets/referencia.png'

const WA = 'https://wa.me/5521964636268?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação.'

// ── Icons ───────────────────────────────────────────────────────────────────

function IconPhone() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
    </svg>
  )
}
function IconPin() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  )
}
function IconWhatsApp() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}
function IconInstagram() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  )
}
function IconFacebook() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  )
}
function IconMail() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
    </svg>
  )
}
function IconArrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  )
}
function IconClock() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
    </svg>
  )
}
function IconMapLg() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  )
}
function IconPhoneLg() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
    </svg>
  )
}
function IconBadge() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <polyline points="9 12 11 14 15 10"/>
    </svg>
  )
}
function IconMapGrid() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>
    </svg>
  )
}

function WhatsAppIconLg({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}

// ── Decorative Tooth SVGs ────────────────────────────────────────────────────
// Molar shape traced from referencia.png:
//   • Crown: two distinct cusps, center valley, sides bow outward
//   • Cervical waist: strong concavity on both sides
//   • Roots: bifurcate into two separate roots, each tapering to rounded tip
//   • Style: organic, slightly asymmetric, sketch-quality

/**
 * Molar path traced from referencia.png — viewBox 0 0 220 300
 *
 * Left cusp: highest point. Right cusp: ~10px lower.
 * Crown sides bow outward, then strong S-curve inward at cervical.
 * Two roots bifurcate with deep V; each tapers to rounded tip.
 * The closed path traces the full silhouette clockwise.
 */
const TOOTH = "M 70 24 C 82 30,98 44,110 48 C 122 42,140 32,150 34 C 162 34,196 68,196 106 C 196 130,182 146,168 152 C 172 164,184 182,188 208 C 190 232,184 260,174 276 C 168 284,154 286,148 278 C 142 270,136 250,126 224 C 118 206,112 188,108 174 C 104 188,96 210,88 234 C 80 256,72 276,60 282 C 52 286,38 282,34 272 C 26 258,24 232,28 208 C 32 184,44 164,48 150 C 38 140,22 122,22 106 C 22 74,42 36,70 24 Z"

/** Hero illustration — referencia.png with brand color overlay */
function ToothHero() {
  return (
    <div className="tooth-hero-wrap" aria-hidden="true">
      <img src={referenciaImg} alt="" className="tooth-ref-img" />
      <svg className="tooth-accents" viewBox="0 0 300 350" fill="none" xmlns="http://www.w3.org/2000/svg">

        {/* ── red smile arc — right side ── */}
        <path d="M 272 52 Q 290 82,272 114" stroke="rgba(229,57,53,0.55)" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <circle cx="272" cy="47"  r="5.5" fill="rgba(229,57,53,0.55)"/>
        <circle cx="272" cy="119" r="5.5" fill="rgba(229,57,53,0.55)"/>

        {/* ── cyan ring (top-left) ── */}
        <circle cx="28" cy="48" r="16" stroke="rgba(93,200,216,0.35)" strokeWidth="2.5" fill="none"/>
        <circle cx="28" cy="48" r="5"  fill="rgba(93,200,216,0.25)"/>

        {/* ── cyan ring (bottom-right) ── */}
        <circle cx="278" cy="290" r="22" stroke="rgba(93,200,216,0.20)" strokeWidth="2" fill="none"/>

        {/* ── floating filled dots ── */}
        <circle cx="14"  cy="160" r="7"  fill="rgba(93,200,216,0.22)"/>
        <circle cx="288" cy="195" r="9"  fill="rgba(93,200,216,0.14)"/>
        <circle cx="20"  cy="280" r="5"  fill="rgba(229,57,53,0.12)"/>
        <circle cx="285" cy="140" r="4"  fill="rgba(229,57,53,0.18)"/>
        <circle cx="260" cy="310" r="6"  fill="rgba(93,200,216,0.18)"/>

        {/* ── small cross/plus marks ── */}
        <line x1="46" y1="200" x2="46" y2="214" stroke="rgba(93,200,216,0.40)" strokeWidth="2" strokeLinecap="round"/>
        <line x1="39" y1="207" x2="53" y2="207" stroke="rgba(93,200,216,0.40)" strokeWidth="2" strokeLinecap="round"/>

        <line x1="256" y1="50" x2="256" y2="62" stroke="rgba(229,57,53,0.35)" strokeWidth="2" strokeLinecap="round"/>
        <line x1="250" y1="56" x2="262" y2="56" stroke="rgba(229,57,53,0.35)" strokeWidth="2" strokeLinecap="round"/>

        {/* ── dashed arc — top left ── */}
        <path d="M 10 100 Q 40 60, 80 80" stroke="rgba(93,200,216,0.28)" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeDasharray="4 6"/>

        {/* ── tiny dots trail ── */}
        <circle cx="100" cy="22"  r="3" fill="rgba(93,200,216,0.30)"/>
        <circle cx="120" cy="14"  r="2" fill="rgba(93,200,216,0.22)"/>
        <circle cx="140" cy="20"  r="3" fill="rgba(93,200,216,0.18)"/>

      </svg>
    </div>
  )
}

/** Watermark tooth — outline only, for section backgrounds */
function ToothWatermark({ className }: { className?: string }) {
  return (
    <svg
      className={`tooth-watermark ${className ?? ''}`}
      viewBox="0 0 220 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d={TOOTH}
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}

// ── Services data ─────────────────────────────────────────────────────────────

const services = [
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>,
    title: 'Clareamento Dental',
    desc: 'Sorriso mais branco e brilhante com técnicas seguras e eficazes.',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>,
    title: 'Limpeza e Prevenção',
    desc: 'Profilaxia completa e orientação para manter sua saúde bucal sempre em dia.',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>,
    title: 'Restaurações',
    desc: 'Restauramos dentes danificados com materiais estéticos de alta qualidade.',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/></svg>,
    title: 'Ortodontia',
    desc: 'Alinhamento com aparelhos fixos, móveis e alinhadores transparentes.',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    title: 'Estética Dental',
    desc: 'Facetas, lentes de contato dental e muito mais para o sorriso que você merece.',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>,
    title: 'Tratamento de Canal',
    desc: 'Procedimento indolor para salvar dentes comprometidos com total segurança.',
  },
]

// ── Notification sound ────────────────────────────────────────────────────────
// Browsers block AudioContext until user gesture — we unlock on first interaction.

let _audioCtx: AudioContext | null = null

function unlockAudio() {
  if (_audioCtx) return
  try {
    _audioCtx = new AudioContext()
  } catch { /* not supported */ }
}

function playNotificationSound() {
  if (!_audioCtx) return
  try {
    const ctx = _audioCtx
    if (ctx.state === 'suspended') ctx.resume()
    const t = ctx.currentTime

    const tone = (freq: number, start: number, dur: number, vol = 0.28) => {
      const osc = ctx.createOscillator()
      const g   = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      osc.connect(g)
      g.connect(ctx.destination)
      g.gain.setValueAtTime(0, start)
      g.gain.linearRampToValueAtTime(vol, start + 0.015)
      g.gain.exponentialRampToValueAtTime(0.001, start + dur)
      osc.start(start)
      osc.stop(start + dur + 0.05)
    }

    tone(880,  t,        0.22, 0.30)
    tone(1320, t + 0.17, 0.22, 0.25)
    tone(1760, t + 0.32, 0.30, 0.18)
  } catch { /* silently ignore */ }
}

// ── Chat popup ────────────────────────────────────────────────────────────────

const chatOptions = [
  { label: 'Clareamento Dental',  msg: 'Olá!%20Tenho%20interesse%20em%20Clareamento%20Dental.%20Pode%20me%20dar%20mais%20informações%3F' },
  { label: 'Limpeza e Prevenção', msg: 'Olá!%20Gostaria%20de%20agendar%20uma%20limpeza%20dental.' },
  { label: 'Ortodontia',          msg: 'Olá!%20Tenho%20interesse%20em%20Ortodontia.%20Pode%20me%20dar%20mais%20informações%3F' },
  { label: 'Estética Dental',     msg: 'Olá!%20Gostaria%20de%20saber%20mais%20sobre%20Estética%20Dental.' },
  { label: 'Outros tratamentos',  msg: 'Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20serviços%20da%20%2BSorrisos.' },
]

function ChatPopup() {
  const [visible, setVisible] = useState(false)
  const [closed,  setClosed]  = useState(false)

  useEffect(() => {
    // Unlock AudioContext on any interaction so browser allows sound
    const events = ['pointerdown', 'pointermove', 'scroll', 'keydown', 'touchstart'] as const
    events.forEach(ev => window.addEventListener(ev, unlockAudio, { once: true, passive: true }))

    const timer = setTimeout(() => {
      setVisible(true)
      playNotificationSound()
    }, 5000)

    return () => {
      clearTimeout(timer)
      events.forEach(ev => window.removeEventListener(ev, unlockAudio))
    }
  }, [])

  if (closed) return null

  return (
    <div className={`chat-popup ${visible ? 'chat-popup--in' : ''}`} role="dialog" aria-label="Atendimento +Sorrisos">
      <button className="chat-popup-close" onClick={() => setClosed(true)} aria-label="Fechar">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      </button>

      <div className="chat-popup-header">
        <div className="chat-popup-avatar-wrap">
          <img src={douotraImg} alt="Atendente +Sorrisos" className="chat-popup-avatar" />
          <span className="chat-popup-online" />
        </div>
        <div className="chat-popup-id">
          <strong>Dra. Lorena · +Sorrisos</strong>
          <span>Online agora</span>
        </div>
      </div>

      <div className="chat-popup-bubble">
        <p>Qual serviço você está procurando hoje?</p>
      </div>

      <div className="chat-popup-options">
        {chatOptions.map((opt) => (
          <a
            key={opt.label}
            href={`https://wa.me/5521964636268?text=${opt.msg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="chat-popup-opt"
          >
            {opt.label}
          </a>
        ))}
      </div>
    </div>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-animate]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            observer.unobserve(e.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="page">

      {/* UP-HEADER */}
      <div className="up-header">
        <div className="up-header-inner">
          <div className="up-header-left">
            <a href="tel:5521964636268" className="up-item">
              <IconPhone />
              (21) 96463-6268
            </a>
            <span className="up-sep" />
            <div className="up-item">
              <IconPin />
              Rua Major Almeida Costa, 14 · Sala 201 · Campo Grande · Rio de Janeiro, RJ
            </div>
          </div>
          <div className="up-header-right">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-dot" aria-label="Instagram">
              <IconInstagram />
            </a>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="social-dot" aria-label="WhatsApp">
              <IconWhatsApp />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-dot" aria-label="Facebook">
              <IconFacebook />
            </a>
            <a href="mailto:contato@maissorrisos.com.br" className="social-dot" aria-label="E-mail">
              <IconMail />
            </a>
          </div>
        </div>
      </div>

      {/* NAV */}
      <div className="nav-bar">
        <nav className="nav">
          <div className="nav-logo">
            <img src={logoImg} alt="+Sorrisos" className="nav-logo-img" />
            <span className="nav-brand">+Sorrisos</span>
          </div>
          <div className="nav-links">
            <a href="#servicos">Serviços</a>
            <a href="#sobre">Equipe</a>
            <a href="#contato">Contato</a>
          </div>
          <a className="nav-cta" href={WA} target="_blank" rel="noopener noreferrer">
            Agendar Consulta
          </a>
        </nav>
      </div>

      {/* HERO */}
      <section className="hero">
        {/* dot-board texture */}
        <div className="hero-dots" aria-hidden="true" />
        {/* decorative background tooth */}
        <img src={referenciaImg} alt="" className="tooth-hero-bg" aria-hidden="true" />

        <div className="hero-inner">
          {/* LEFT — text */}
          <div className="hero-content">
            <span className="hero-tag">
              <span className="hero-tag-dot" />
              Clínica Odontológica · Campo Grande, Rio de Janeiro
            </span>
            <h1 className="hero-headline">
              Nosso foco é<br />
              <em>te fazer sorrir</em>
            </h1>
            <p className="hero-sub">
              Cuidado odontológico completo, com atenção personalizada e tecnologia moderna — para você se apaixonar pelo seu sorriso.
            </p>
            <div className="hero-actions">
              <a className="btn-primary" href={WA} target="_blank" rel="noopener noreferrer">
                <WhatsAppIconLg />
                Agendar Avaliação Gratuita
              </a>
              <a className="btn-ghost" href="#servicos">
                Nossos serviços
                <IconArrow />
              </a>
            </div>
          </div>

          {/* RIGHT — tooth illustration */}
          <div className="hero-illustration">
            <ToothHero />
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="trust">
        <div className="trust-inner">
          <div className="badge-item" data-animate="fade-up" style={{transitionDelay: '0s'}}>
            <span className="badge-num">+500</span>
            <span className="badge-label">Pacientes Atendidos</span>
          </div>
          <div className="badge-divider" />
          <div className="badge-item" data-animate="fade-up" style={{transitionDelay: '0.1s'}}>
            <span className="badge-num">CRO 50663</span>
            <span className="badge-label">Profissional Registrada</span>
          </div>
          <div className="badge-divider" />
          <div className="badge-item" data-animate="fade-up" style={{transitionDelay: '0.2s'}}>
            <span className="badge-num">EPAO 8372</span>
            <span className="badge-label">Estabelecimento Regulado</span>
          </div>
          <div className="badge-divider" />
          <div className="badge-item" data-animate="fade-up" style={{transitionDelay: '0.3s'}}>
            <span className="badge-num">100%</span>
            <span className="badge-label">Atendimento Humanizado</span>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="services" id="servicos">
        <ToothWatermark className="tooth-services-bg" />
        <div className="section-header" data-animate="fade-up">
          <span className="section-label">Nossos Serviços</span>
          <h2>Tudo que seu sorriso precisa</h2>
          <p>Uma linha completa de tratamentos para cuidar da saúde e estética do seu sorriso.</p>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div className="service-card" key={s.title} data-animate="fade-up" style={{transitionDelay: `${i * 0.07}s`}}>
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SOBRE */}
      <section className="about" id="sobre">
        <div className="about-inner">
          <div className="about-photo-side" data-animate="fade-left">
            <div className="about-photo-frame">
              <img src={douotraImg} alt="Dra. Lorena Cardoso" className="about-photo" />
              <div className="about-photo-overlay">
                <img src={logoImg} alt="" className="about-overlay-logo" />
                <div>
                  <strong>Dra. Lorena Cardoso</strong>
                  <span>Cirurgiã-Dentista · CRO 50663</span>
                </div>
              </div>
            </div>
          </div>
          <div className="about-text-side" data-animate="fade-right">
            <span className="section-label">Nossa Equipe</span>
            <h2>Conheça a Dra. Lorena Cardoso</h2>
            <p>Com formação sólida e dedicação ao cuidado humanizado, a Dra. Lorena e sua equipe estão prontos para oferecer o melhor tratamento odontológico — com atenção, carinho e tecnologia de ponta.</p>
            <p>Na <strong>+Sorrisos</strong>, cada paciente é único. Nosso compromisso é proporcionar uma experiência confortável e resultados que fazem você querer sorrir sempre.</p>
            <div className="credentials">
              <div className="cred-item">
                <IconBadge />
                <div><strong>CRO 50663</strong><span>Cirurgiã-Dentista registrada</span></div>
              </div>
              <div className="cred-item">
                <IconBadge />
                <div><strong>EPAO 8372</strong><span>Estabelecimento regulamentado</span></div>
              </div>
            </div>
            <a className="btn-primary" href={WA} target="_blank" rel="noopener noreferrer">
              <WhatsAppIconLg />
              Falar com a equipe
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <ToothWatermark className="tooth-cta-bg" />
        <div className="cta-inner" data-animate="fade-up">
          <img src={logoImg} alt="" className="cta-logo" aria-hidden="true" />
          <div className="cta-text">
            <h2>Pronto para transformar seu sorriso?</h2>
            <p>Agende sua avaliação gratuita e dê o primeiro passo para o sorriso que você sempre sonhou.</p>
          </div>
          <a className="btn-primary large" href={WA} target="_blank" rel="noopener noreferrer">
            <WhatsAppIconLg size={22} />
            Agendar pelo WhatsApp
          </a>
        </div>
      </section>

      {/* LOCALIZAÇÃO */}
      <section className="location" id="contato">
        <div className="section-header" data-animate="fade-up">
          <span className="section-label">Localização</span>
          <h2>Venha nos visitar</h2>
        </div>
        <div className="location-card" data-animate="fade-up" style={{transitionDelay: '0.15s'}}>
          <div className="location-info">
            <div className="location-item">
              <IconMapLg />
              <div>
                <strong>Endereço</strong>
                <p>Rua Major Almeida Costa, 14 — Sala 201</p>
                <p>Campo Grande, Rio de Janeiro</p>
              </div>
            </div>
            <div className="location-item">
              <IconPhoneLg />
              <div>
                <strong>WhatsApp</strong>
                <p>(21) 96463-6268</p>
              </div>
            </div>
            <div className="location-item">
              <IconClock />
              <div>
                <strong>Horário de Atendimento</strong>
                <p>Segunda a Sexta: 8h às 18h</p>
                <p>Sábado: 8h às 13h</p>
              </div>
            </div>
            <a className="btn-primary" href={WA} target="_blank" rel="noopener noreferrer" style={{marginTop: '0.5rem'}}>
              <WhatsAppIconLg />
              Agendar Consulta
            </a>
          </div>
          <a
            href="https://maps.google.com/?q=Rua+Major+Almeida+Costa,14+Campo+Grande+Rio+de+Janeiro"
            target="_blank"
            rel="noopener noreferrer"
            className="map-area"
          >
            <IconMapGrid />
            <strong>Ver no Google Maps</strong>
            <p>Rua Major Almeida Costa, 14 — Sala 201<br />Campo Grande, Rio de Janeiro / RJ</p>
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logo-row">
              <img src={logoImg} alt="+Sorrisos" className="footer-logo-img" />
              <span className="footer-brand-name">+Sorrisos</span>
            </div>
            <p>Nosso foco é te fazer sorrir.</p>
          </div>
          <div className="footer-info">
            <p><strong>RT.:</strong> CRO 50663 — Lorena Cardoso</p>
            <p><strong>EPAO:</strong> 8372</p>
            <p>Rua Major Almeida Costa, 14 — Sala 201</p>
            <p>Campo Grande, Rio de Janeiro</p>
          </div>
          <div className="footer-contact">
            <span className="footer-contact-label">Fale conosco</span>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="footer-wa-link">
              <WhatsAppIconLg />
              (21) 96463-6268
            </a>
            <div className="footer-socials">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-dot sm" aria-label="Instagram"><IconInstagram /></a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-dot sm" aria-label="Facebook"><IconFacebook /></a>
              <a href="mailto:contato@maissorrisos.com.br" className="social-dot sm" aria-label="E-mail"><IconMail /></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} +Sorrisos Clínica Odontológica. Todos os direitos reservados.</p>
          <a
            href="https://smartlanding.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-dev"
          >
            Desenvolvido por <strong>SmartLanding</strong>
          </a>
        </div>
      </footer>

      {/* CHAT POPUP */}
      <ChatPopup />

      {/* FAB */}
      <a className="fab-whatsapp" href={WA} target="_blank" rel="noopener noreferrer" aria-label="Falar pelo WhatsApp">
        <WhatsAppIconLg size={26} />
      </a>

    </div>
  )
}
