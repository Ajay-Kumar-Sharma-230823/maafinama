import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, Check, Heart, Mail, Sparkles } from 'lucide-react'

const apologies = [
  { name: 'Bunny', line: 'Please forgive me?', detail: 'I brought a flower and all my courage.', image: '/story-duo.png', color: '#d987b3', number: '01' },
  { name: 'Teddy', line: 'I know it hurt.', detail: 'I am holding this little sorry very carefully.', image: '/animals/teddy.png', color: '#c47a58', number: '02' },
  { name: 'Kitten', line: 'I am listening now.', detail: 'This flower is for every feeling I missed.', image: '/animals/kitten.png', color: '#e79791', number: '03' },
  { name: 'Penguin', line: 'A tiny note for you.', detail: 'It says: you matter to me, so much.', image: '/animals/penguin.png', color: '#8d91c6', number: '04' },
  { name: 'Puppy', line: 'I hope you smile soon.', detail: 'I will be gentler, one day at a time.', image: '/animals/puppy.png', color: '#ddaa72', number: '05' }
]

const hearts = Array.from({ length: 18 }, (_, id) => ({ id, left: `${(id * 23 + 4) % 100}%`, delay: `${(id % 6) * -1.35}s`, size: `${11 + (id % 4) * 5}px` }))

function FloatingHearts() {
  return <div className="floating-hearts" aria-hidden="true">{hearts.map(heart => <i key={heart.id} style={{ left: heart.left, animationDelay: heart.delay, fontSize: heart.size }}>{heart.id % 4 === 0 ? '✦' : '♥'}</i>)}</div>
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const [current, setCurrent] = useState(0)
  const [noteOpen, setNoteOpen] = useState(false)
  const [noCount, setNoCount] = useState(0)
  const [accepted, setAccepted] = useState(false)

  useEffect(() => { const timer = window.setTimeout(() => setLoading(false), 850); return () => window.clearTimeout(timer) }, [])
  useEffect(() => {
    const carousel = window.setInterval(() => setCurrent(value => (value + 1) % apologies.length), 3500)
    return () => window.clearInterval(carousel)
  }, [])

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const animal = apologies[current]

  return <main className="sorry-site">
    <AnimatePresence>{loading && <motion.div className="loading-screen" exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: .4 }}><div>♥</div><p>one little moment...</p></motion.div>}</AnimatePresence>

    <section className="sorry-hero" id="top">
      <FloatingHearts />
      <nav className="top-nav"><a href="#top" className="wordmark"><b>♡</b> a little sorry</a><span>from Aditya Kumrawat</span></nav>
      <div className="hero-layout">
        <motion.div className="hero-words" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35, duration: .7 }}>
          <p className="overline"><Sparkles size={14} /> just one honest thing</p>
          <h1>I’m<br /><i>Sorry.</i></h1>
          <p className="hero-description">Not the quick kind of sorry. The kind that comes with a full heart, a little courage, and a promise to do better.</p>
          <button className="start-button" onClick={() => scrollTo('animal-apologies')}>Meet the little apology crew <ArrowDown size={17} /></button>
        </motion.div>
        <motion.div className="hero-characters" initial={{ opacity: 0, x: 35, scale: .88 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ type: 'spring', bounce: .28, delay: .2 }}><div className="hero-orb" /><img src="/animal-universe.png" alt="A teddy bear, bunny, kitten, penguin, puppy and duck gathered around a heart" /><div className="heart-tag">a very big<br /><strong>sorry</strong></div></motion.div>
      </div>
      <p className="hero-foot">scroll for five little apologies <span>↓</span></p>
    </section>

    <section className="apology-carousel" id="animal-apologies">
      <div className="section-intro"><p className="overline"><Heart size={13} fill="currentColor" /> five tiny ambassadors</p><h2>They all came<br />to say <i>sorry.</i></h2><p>One by one, every 3.5 seconds.</p></div>
      <div className="carousel-shell" style={{ '--accent': animal.color } as React.CSSProperties}>
        <div className="carousel-copy"><div className="slide-count"><span>{animal.number}</span><i /> <small>05</small></div><AnimatePresence mode="wait"><motion.div key={animal.name} className="animal-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: .42 }}><p className="animal-name">{animal.name} says</p><h3>“{animal.line}”</h3><p>{animal.detail}</p></motion.div></AnimatePresence><div className="carousel-timer"><motion.i key={current} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 3.5, ease: 'linear' }} /></div><div className="carousel-nav">{apologies.map((item, index) => <button key={item.name} onClick={() => setCurrent(index)} aria-label={`Show ${item.name}'s apology`} className={index === current ? 'active' : ''}><span>{item.number}</span></button>)}</div></div>
        <div className="animal-portrait"><span className="portrait-halo" /><AnimatePresence mode="wait"><motion.img key={animal.image} src={animal.image} alt={`${animal.name} bringing an apology`} initial={{ opacity: 0, x: 52, rotate: 5, scale: .82 }} animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }} exit={{ opacity: 0, x: -40, rotate: -4, scale: .87 }} transition={{ type: 'spring', bounce: .25, duration: .72 }} /></AnimatePresence><div className="portrait-sticker">♥<span>for you</span></div></div>
      </div>
      <p className="tap-note">It keeps moving gently on its own — tap a number anytime.</p>
    </section>

    <section className="note-section" id="note">
      <FloatingHearts />
      <div className="note-layout"><div className="note-copy"><p className="overline"><Mail size={14} /> there is one more thing</p><h2>A note, written<br />with <i>care.</i></h2><p>Some words are easier to put inside a letter. Open this one whenever you feel ready.</p>{!noteOpen && <button className="open-note" onClick={() => setNoteOpen(true)}>Open my sorry note <Mail size={17} /></button>}</div><div className={`letter-scene ${noteOpen ? 'opened' : ''}`}><AnimatePresence mode="wait">{!noteOpen ? <motion.button key="envelope" className="envelope" onClick={() => setNoteOpen(true)} initial={{ rotate: -4, y: 12 }} animate={{ rotate: [-4, 3, -4], y: [12, 0, 12] }} transition={{ repeat: Infinity, duration: 3.2 }} aria-label="Open the apology note"><span className="envelope-flap" /><i>♥</i><b>tap to open</b></motion.button> : <motion.article key="letter" className="open-letter" initial={{ opacity: 0, rotateX: -58, y: 52 }} animate={{ opacity: 1, rotateX: 0, y: 0 }} transition={{ type: 'spring', bounce: .2, duration: .8 }}><span>for you, with all my heart</span><p>Dear you,</p><h3>I’m sorry for the moments that made your heart feel heavy.</h3><p>I never wanted to hurt you. I’m going to listen better, understand more, and keep becoming someone who feels safe for you.</p><p>Thank you for being you.</p><b>— Aditya</b><i className="letter-seal">♥</i></motion.article>}</AnimatePresence></div></div>
    </section>

    <section className={`choice-section ${noCount ? 'again' : ''}`} id="choice">
      <FloatingHearts />
      <AnimatePresence mode="wait">{accepted ? <motion.div key="thank-you" className="choice-card thank-you" initial={{ opacity: 0, scale: .86 }} animate={{ opacity: 1, scale: 1 }}><span className="celebrate">✦</span><p className="overline">thank you</p><h2>Thank you for<br /><i>forgiving me.</i></h2><p>I’ll try to change myself—not just with words, but in the small ways that matter every day.</p><span className="signature">with all my care,<br />Aditya</span></motion.div> : <motion.div key={`choice-${noCount}`} className="choice-card" initial={{ opacity: 0, y: 25, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 1.08 }}><p className="overline">{noCount ? `still here · sorry no. ${String(noCount + 1).padStart(2, '0')}` : 'one last question'}</p><h2>{noCount ? <>I’m <i>really</i><br />SORRY.</> : <>Can you<br /><i>forgive me?</i></>}</h2><p>{noCount ? 'I understand if you are still upset. I will keep trying to make it right.' : 'No pressure. Just an honest question from someone who cares about you.'}</p><div className="choice-buttons"><button className="accept" onClick={() => setAccepted(true)}><Check size={17} /> Yes, I forgive you</button><button className="not-yet" onClick={() => setNoCount(value => value + 1)}>Not yet</button></div>{noCount > 0 && <span className="repeat-note">I will wait. I will listen. I will keep saying sorry.</span>}</motion.div>}</AnimatePresence>
    </section>
    <footer>made only to say one thing — <b>I’m sorry.</b></footer>
  </main>
}
