import './journal.css'
import { useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { projects } from '../../data/projects'
import { contactLinks } from '../../constants/links'
import heroPhoto from '../../assets/hero.webp'

const SPOTIFY_TRACK_ID = '2KnNV0Ahhb5qkK83LKymZE'

const skills = [
  { name: 'Expo', now: true },
  { name: 'React Native', now: true },
  { name: 'TypeScript', now: true },
  { name: 'JavaScript', now: true },
  { name: 'PostgreSQL', now: true },
  { name: 'Flutter' },
  { name: 'Laravel' },
  { name: 'PHP' },
  { name: 'Python' },
  { name: 'MySQL' },
]

// each title letter is cut from a different scrap of paper
const titleScraps = [
  ['A', 'kraft'], ['i', 'cream'], ['n', 'rust'], ['a', 'ink'],
]
const titleWord = [
  ['R', 'cream'], ['o', 'sage'], ['s', 'ink'], ['l', 'kraft'], ['a', 'pink'], ['n', 'cream'],
]

const RECEIPT_DATE = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: '2-digit' })
const receiptItems = [
  [<span key="ja" lang="ja">日本語</span>, 'in progress'],
  ['daily laughs', 'x1'],
  ['trying', 'x∞'],
  [<a key="ateez" className="scrap-link" href="https://www.youtube.com/channel/UC2e4Ukj5Pfr7cb3KpJAFBdQ" target="_blank" rel="noopener noreferrer">Ateez</a>, 'on repeat'],
]

// neutral papers plus at most three accents: blue, butter and dusty rose
const stickerColors = ['cream', 'yellow', 'pink', 'sage']

function Piece({ tilt = 0, className = '', children, ...rest }) {
  return (
    <motion.div
      className={`scrap-piece ${className}`}
      style={{ '--tilt': `${tilt}deg` }}
      initial={{ opacity: 0, y: 18, rotate: tilt * 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 140, damping: 18 }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

function Tape({ className = '' }) {
  return <span aria-hidden="true" className={`scrap-tape ${className}`} />
}

function CutTitle({ letters, offset = 0 }) {
  return letters.map(([ch, paper], i) => (
    <span
      key={i}
      className={`scrap-letter scrap-paper-${paper}`}
      style={{
        '--r': `${((i * 37) % 11) - 5}deg`,
        '--i': i + offset,
        // where this scrap lies before it settles: a jumbled, pseudo-random spot
        '--dx': `${(((i + offset) * 29) % 37) - 18}px`,
        '--dy': `${(((i + offset) * 17) % 29) - 14}px`,
        '--sr': `${(((i + offset) * 41) % 51) - 25}deg`,
      }}
    >
      {ch}
    </span>
  ))
}

// Nav tabs scroll their section to the middle of the screen.
// A section taller than the screen lines up with the top instead, so its start isn't cut off.
function scrollToSection(e) {
  const id = e.currentTarget.getAttribute('href').slice(1)
  const el = document.getElementById(id)
  if (!el) return
  e.preventDefault()
  const fits = el.offsetHeight < window.innerHeight * 0.9
  el.scrollIntoView({ block: fits ? 'center' : 'start' })
  history.replaceState(null, '', `#${id}`)
}

function JournalApp() {
  // the title letters start jumbled and slide into place on hover (or tap on touch screens)
  const [settled, setSettled] = useState(false)
  return (
    <MotionConfig reducedMotion="user">
      <div className="scrap-board min-h-screen overflow-x-hidden">
        <div className="mx-auto max-w-5xl px-5 pt-14 pb-24 sm:px-8">
          {/* Title */}
          <header className="text-center">
            <h1 className={`scrap-title ${settled ? 'is-settled' : ''}`} aria-label="Aina Roslan" onClick={() => setSettled((v) => !v)}>
              <span aria-hidden="true" className="inline-flex flex-wrap justify-center gap-y-3">
                <span className="inline-flex"><CutTitle letters={titleScraps} /></span>
                <span className="inline-block w-5" />
                <span className="inline-flex"><CutTitle letters={titleWord} offset={titleScraps.length} /></span>
              </span>
            </h1>
            <p className="scrap-label mt-6 inline-block">Front End Developer</p>
            <nav aria-label="Sections" className="mt-7 flex flex-wrap justify-center gap-3">
              <a className="scrap-tab scrap-paper-yellow" href="#hello" onClick={scrollToSection}>about</a>
              <a className="scrap-tab scrap-paper-pink" href="#work" onClick={scrollToSection}>things I made</a>
              <a className="scrap-tab scrap-paper-sage" href="#contact" onClick={scrollToSection}>say hi</a>
            </nav>
          </header>

          <main id="main-content">
            {/* Page 1: hello */}
            <section id="hello" aria-labelledby="hello-title" className="mt-16 grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <Piece tilt={-4} className="relative mx-auto w-64 sm:w-72">
                <figure className="scrap-polaroid">
                  <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-[-4deg]" />
                  <img src={heroPhoto} width={288} height={288} alt="Aina Roslan" className="scrap-faded block w-full h-auto" />
                  <figcaption className="scrap-hand pt-2 pr-2 text-right text-2xl text-[#5a524a]">
                    &apos;25 11 29
                  </figcaption>
                </figure>
              </Piece>

              <Piece tilt={1.5} className="relative">
                {/* tape sits outside the torn paper so the paper's edge mask doesn't clip it */}
                <Tape className="-top-3 right-10 rotate-[6deg] scrap-tape-pink" />
                <div className="scrap-torn scrap-paper-lined px-7 pt-8 pb-10 sm:px-9">
                  <h2 id="hello-title" className="scrap-hand text-4xl leading-none text-[#3a3633]"><span lang="ja" className="font-normal">アイナです</span></h2>
                  <div className="scrap-body mt-5 space-y-4">
                    <p>
                      I build the things people tap and scroll through, and I&apos;ve been at it since tinkering with my childhood blog.{' '}
                      <span className="scrap-hand whitespace-nowrap text-[1.2em] text-[#7a7068]">(I know, AI is taking my job.)</span>
                    </p>
                  </div>
                </div>
              </Piece>
            </section>

            {/* Song, right under the hello page */}
            <section aria-labelledby="song-title" className="mt-20 grid items-start gap-12 md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] md:gap-10">
              <Piece tilt={1} className="relative w-full">
                <div className="scrap-card scrap-paper-cream px-5 pt-9 pb-6">
                  <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-[2deg] scrap-tape-pink" />
                  <h2 id="song-title" className="scrap-hand mb-3 text-3xl text-[#3a3633]">stuck in my head</h2>
                  <iframe
                    src={`https://open.spotify.com/embed/track/${SPOTIFY_TRACK_ID}?utm_source=generator`}
                    title="Song on repeat lately, on Spotify"
                    width="100%"
                    height="152"
                    style={{ border: 0, borderRadius: 12, display: 'block' }}
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                  />
                </div>
              </Piece>

              {/* "Currently" receipt */}
              <Piece tilt={-2.5} className="relative mx-auto w-64">
                <div className="scrap-receipt" role="group" aria-label="Currently">
                  <p className="text-center tracking-[0.3em]">CURRENTLY</p>
                  <p className="text-center text-[10px] opacity-70">{RECEIPT_DATE}</p>
                  <hr />
                  <dl>
                    {receiptItems.map(([item, qty], i) => (
                      <div key={i} className="flex justify-between gap-3">
                        <dt>{item}</dt>
                        <dd className="text-right">{qty}</dd>
                      </div>
                    ))}
                  </dl>
                  <hr />
                  <div className="flex justify-between gap-3 font-medium">
                    <span>TOTAL</span>
                    <span className="text-right">still figuring<br />it out</span>
                  </div>
                  <hr />
                  <p className="text-center text-[10px] opacity-70">no refunds on time spent</p>
                </div>
              </Piece>
            </section>
            {/* Page 2: stickers */}
            <section aria-labelledby="skills-title" className="mt-20">
              <Piece tilt={-1} className="relative mx-auto max-w-3xl">
                <div className="scrap-card scrap-paper-kraft px-6 pt-10 pb-8 sm:px-10">
                  <Tape className="-top-3 left-8 rotate-[-8deg]" />
                  <Tape className="-top-3 right-8 rotate-[7deg] scrap-tape-blue" />
                  <h2 id="skills-title" className="scrap-hand text-4xl text-[#3a3633]">collected along the way</h2>
                  <p className="scrap-hand text-xl text-[#5a5048]">the starred ones are what I use right now</p>
                  <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-4">
                    {skills.map(({ name, now }, i) => (
                      <li
                        key={name}
                        className={`scrap-sticker scrap-paper-${stickerColors[i % stickerColors.length]}`}
                        style={{ '--r': `${((i * 53) % 9) - 4}deg` }}
                      >
                        {now && <span aria-hidden="true" className="scrap-star">★</span>}
                        {name}
                        {now && <span className="sr-only"> (using now)</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              </Piece>
            </section>

            {/* Page 3: tickets */}
            <section id="work" aria-labelledby="work-title" className="mt-20">
              <h2 id="work-title" className="scrap-label mx-auto block w-fit text-center">things I made <span className="normal-case tracking-normal opacity-70">(syok sendiri)</span></h2>
              <div className="mt-8 grid gap-10 md:grid-cols-2">
                {projects.map((p, i) => (
                  <Piece key={p.name} tilt={i % 2 ? 2 : -2}>
                    <article className="scrap-ticket">
                      <div className="scrap-ticket-main">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#4f78a8]">{p.tag}</p>
                        <h3 className="mt-1 text-3xl text-[#3a3633]" style={{ fontFamily: "'Fraunces', serif" }}>{p.name}</h3>
                        <p className="scrap-body mt-3 text-base">{p.description}</p>
                        <p className="mt-3 font-mono text-[11px] text-[#7a7068]">{p.stack.join(' · ')}</p>
                      </div>
                      <a
                        className="scrap-ticket-stub"
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.name} code on ${p.linkLabel}`}
                      >
                        <span>admit one</span>
                        <span className="scrap-hand text-xl normal-case tracking-normal">→</span>
                      </a>
                    </article>
                  </Piece>
                ))}
              </div>
            </section>

          </main>

          {/* Contact: postage stamps */}
          <footer id="contact" className="mt-24 text-center">
            <h2 className="scrap-label inline-block">say hi</h2>
            <ul className="mt-8 flex flex-wrap justify-center gap-6">
              {contactLinks.map(({ href, label, target }, i) => (
                <li key={label} style={{ '--r': `${[-5, 3, -2][i % 3]}deg` }} className="scrap-stamp-wrap">
                  <a className="scrap-stamp" href={href} target={target} rel={target === '_blank' ? 'noopener noreferrer' : undefined}>
                    <span className={`scrap-stamp-inner scrap-paper-${['pink', 'sage', 'yellow'][i % 3]}`}>
                      <span className="scrap-hand text-2xl">{label.toLowerCase()}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <Piece tilt={-3} className="mx-auto mt-14 w-fit">
              <p className="scrap-note scrap-hand text-3xl">
                <span lang="ja" className="font-normal">僕が僕のすべて</span>
              </p>
            </Piece>
          </footer>
        </div>
      </div>
    </MotionConfig>
  )
}

export default JournalApp
