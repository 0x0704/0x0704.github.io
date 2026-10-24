import { motion } from 'framer-motion'
import Typewriter from './Typewriter'
import Badge from './Badge'
import { today, filmDate } from '../utils/formatter'
import heroPhoto from '../assets/hero.webp'

// When the hero photo was taken, shown as the film date stamp
const PHOTO_DATE = new Date(2025, 10, 29)

function Hero() {
  return (
    <section id="hero" aria-label="Introduction" className="min-h-screen flex flex-col justify-center items-center text-center">
      <div className="flex items-center justify-center gap-12 flex-wrap w-full">
        <motion.div className="text-center"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <Badge className="mb-5">{today()}</Badge>
          <h1 className="text-6xl md:text-7xl mb-4 text-bone">
            Aina Roslan
          </h1>
          <p className="text-lg md:text-xl text-bone-dim mb-3">
            <Typewriter text="Front End Developer" />
          </p>
          <p className="font-display italic text-lg md:text-xl text-bone-dim">
            Just another debug enthusiast
          </p>
        </motion.div>

        <motion.div className="film-frame inline-block"
          style={{ rotate: -1.5 }}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <img
            src={heroPhoto}
            width={280}
            height={280}
            alt="Aina Roslan"
            className="w-[220px] h-[220px] md:w-[280px] md:h-[280px] object-cover block"
            style={{ filter: 'sepia(0.25) saturate(0.85) contrast(1.08) brightness(0.95)' }}
          />
          <span aria-hidden="true" className="date-stamp absolute right-6 bottom-9 text-sm">{filmDate(PHOTO_DATE)}</span>
          <motion.span
            lang="ja"
            className="thought-bubble"
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9, duration: 0.4, ease: 'backOut' }}
          >
            疲れた
          </motion.span>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
