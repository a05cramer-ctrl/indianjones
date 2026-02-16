import { useState, useEffect, useRef } from 'react'
import './App.css'

import explorerImg from './image.png'

function App() {
  const [glitch, setGlitch] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [eyeTrack, setEyeTrack] = useState(false)
  const [virusPopup, setVirusPopup] = useState(false)
  const [blink, setBlink] = useState(false)
  const [flashMsg, setFlashMsg] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)

  // Random glitch
  useEffect(() => {
    const id = setInterval(() => {
      if (Math.random() < 0.15) setGlitch(true)
    }, 2000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (glitch) setTimeout(() => setGlitch(false), 150)
  }, [glitch])

  // Cursor tracking
  useEffect(() => {
    const move = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  // Blink
  useEffect(() => {
    const id = setInterval(() => {
      setBlink(true)
      setTimeout(() => setBlink(false), 100)
    }, 3000 + Math.random() * 4000)
    return () => clearInterval(id)
  }, [])

  // Virus popup after 5 seconds
  useEffect(() => {
    const id = setTimeout(() => setVirusPopup(true), 5000)
    return () => clearTimeout(id)
  }, [])

  // Random flash messages
  useEffect(() => {
    const msgs = ['YOU ARE BEING WATCHED', 'ERROR', 'CURSED', 'DO NOT SCROLL', 'WEN MOON', 'NFA BTW']
    const id = setInterval(() => {
      if (Math.random() < 0.08) {
        setFlashMsg(msgs[Math.floor(Math.random() * msgs.length)])
        setTimeout(() => setFlashMsg(''), 200)
      }
    }, 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <div ref={containerRef} className={`site ${glitch ? 'glitch' : ''}`}>
      {/* VHS scanlines */}
      <div className="scanlines" />
      {/* Static noise */}
      <div className="noise" />

      {/* Random flash */}
      {flashMsg && <div className="flash-msg">{flashMsg}</div>}

      {/* Virus popup */}
      {virusPopup && (
        <div className="virus-popup" onClick={() => setVirusPopup(false)}>
          <div className="virus-box">
            <h3>⚠️ WARNING ⚠️</h3>
            <p>YOUR COMPUTER HAS BEEN INFECTED WITH $JONEZ</p>
            <p className="virus-small">(this is a feature)</p>
            <button>[ CLICK TO ACCEPT YOUR FATE ]</button>
          </div>
        </div>
      )}

      {/* Hero - THE IMAGE */}
      <header className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <h1 className={`title ${glitch ? 'title-glitch' : ''}`}>
            <span className="title-r">INDIAN</span>
            <span className="title-g">JONES</span>
          </h1>
          <div className="image-container" onMouseEnter={() => setEyeTrack(true)} onMouseLeave={() => setEyeTrack(false)}>
            <img
              src={explorerImg}
              alt=""
              className={`hero-image ${blink ? 'blink' : ''}`}
              style={
                eyeTrack
                  ? {
                      transform: `translate(${(cursorPos.x - window.innerWidth / 2) * 0.02}px, ${(cursorPos.y - window.innerHeight / 2) * 0.02}px)`,
                    }
                  : undefined
              }
            />
            <div className="airpods-badge">🎧 LISTENING TO: WEN MOON PODCAST</div>
            <div className="cursed-badge">CURSED</div>
          </div>
          <p className="tagline">THE CURSE HAS BEEN TOKENIZED</p>
          <p className="symbol">$JONEZ</p>
          <div className="cta-buttons">
            <a href="https://x.com/IndianJones_Dev" target="_blank" rel="noopener noreferrer" className="cta">
              TWITTER
            </a>
            <a href="https://dexscreener.com/solana/GSAsm2TdTQoaqkrdiUtVhkyrxuG27YwQzAYzz2yppump" target="_blank" rel="noopener noreferrer" className="cta">
              CHART
            </a>
            <a href="https://jup.ag/swap/SOL-GSAsm2TdTQoaqkrdiUtVhkyrxuG27YwQzAYzz2yppump" target="_blank" rel="noopener noreferrer" className="cta">
              BUY
            </a>
          </div>
        </div>
      </header>

      {/* Broken section */}
      <section className="section broken">
        <h2>⚠️ DO NOT TOUCH THE ALTAR ⚠️</h2>
        <p>(unless buying)</p>
      </section>

      {/* Tokenomics - looks like a corrupted text file */}
      <section className="section tokenomics">
        <h2>// SACRED_CARVINGS.TXT</h2>
        <pre className="code-block">
{`> Total supply: 1,000,000,000 $JONEZ
> LP: [REDACTED] [BURNED] [LOST]
> Team tokens: 0 (we are but worms)
> Tax: 0%
> Status: CURSED
> Last modified: never
> Do not open`}
        </pre>
      </section>

      {/* Roadmap - wrong font, wrong vibe */}
      <section className="section roadmap">
        <h2>EXPEDITIONS (real)</h2>
        <div className="phases">
          <div className="phase">PHASE 1: Escape the rug (we didn't)</div>
          <div className="phase">PHASE 2: Temple of liquidity (maybe)</div>
          <div className="phase">PHASE 3: $100M (lol)</div>
          <div className="phase">PHASE 4: Moon (we have no idea)</div>
        </div>
      </section>

      {/* Meme zone */}
      <section className="section memes">
        <h2>THE FORBIDDEN ARCHIVE</h2>
        <p className="sub">(view at your own risk)</p>
        <div className="meme-grid">
          {['CURSED CHART', 'RUG SURVIVOR', 'APE GANG', 'WEN MOON', 'NOT FINANCIAL ADVICE', 'NFA BTW'].map((m, i) => (
            <div key={i} className="meme-cell" style={{ animationDelay: `${i * 0.2}s` }}>
              {m}
            </div>
          ))}
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee">
        <span>
          $JONEZ $JONEZ $JONEZ NOT FINANCIAL ADVICE CURSED WEN MOON NFA DYOR WAGMI
          $JONEZ $JONEZ $JONEZ NOT FINANCIAL ADVICE CURSED WEN MOON NFA DYOR WAGMI
        </span>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>YOU ARE NOW CURSED</p>
        <p>DYOR NFA WAGMI probably not</p>
        <p className="tiny">this site will self-destruct in 0 seconds</p>
      </footer>
    </div>
  )
}

export default App
