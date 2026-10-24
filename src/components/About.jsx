import { motion } from 'framer-motion'
import Header from './Header'
import Highlight from './Highlight'

const SPOTIFY_TRACK_ID = '0joX0qto5EPiOzxptqmirS'

// Little pirate ship that sails over "ATEEZ" on hover (styles in index.css)
function PirateShip() {
  return (
    <span className="ateez-ship" aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none">
        <path d="M16 2v19" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M16 2.5h5l-1.2 1.5 1.2 1.5h-5z" fill="#fff" />
        {/* black sail with skull and crossbones */}
        <path d="M7.5 7q8.5 2.5 17 0v12q-8.5 2.5-17 0z" fill="#000" stroke="#fff" strokeWidth="1" strokeLinejoin="round" />
        <path d="M12 16.5l8 3M12 19.5l8-3" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" />
        <circle cx="16" cy="12" r="2.8" fill="#fff" />
        <rect x="14.4" y="13.6" width="3.2" height="2" rx="0.5" fill="#fff" />
        <circle cx="15" cy="12" r="0.75" fill="#000" />
        <circle cx="17" cy="12" r="0.75" fill="#000" />
        {/* hull */}
        <path d="M3 21.5h26l-4 6.5H7z" fill="#000" stroke="#fff" strokeWidth="1" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

function About() {
  return (
    <section id="about" aria-label="About me" className="min-h-screen flex flex-col justify-center items-center text-center px-8">
      <motion.div
        className="max-w-3xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <Header jp="私について">About Me</Header>

        <p className="text-lg md:text-xl leading-relaxed text-bone-dim">
          I'm a <Highlight color="pink">front-end developer</Highlight>. My first lines of code went into customising my <Highlight>personal blog</Highlight> as a kid, and I never really stopped. I also take on backend and database work when needed.
          <br /><br />
          Outside of work, I'm learning <Highlight color="pink"><span lang="ja" className="not-italic">日本語</span></Highlight>, watching anything that gives me my daily dose of laughs, and listening to a lot of <a href="https://www.youtube.com/channel/UC2e4Ukj5Pfr7cb3KpJAFBdQ" target="_blank" rel="noopener noreferrer" className="ateez-link"><PirateShip /><Highlight>Ateez</Highlight></a>.
        </p>

        <figure className="mt-10 mx-auto max-w-md">
          <figcaption className="date-stamp text-xs mb-4">on repeat lately</figcaption>
          <iframe
            src={`https://open.spotify.com/embed/track/${SPOTIFY_TRACK_ID}?utm_source=generator`}
            title="Song on repeat lately, on Spotify"
            width="100%"
            height="152"
            style={{ border: 0, borderRadius: 12, boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </figure>
      </motion.div>
    </section>
  )
}

export default About
