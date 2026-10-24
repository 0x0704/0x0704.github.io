import { motion } from 'framer-motion'
import Header from './Header'
import { contactLinks } from '../constants/links'

function Contact() {
  return (
    <section id="contact" aria-label="Contact" className="min-h-screen flex flex-col justify-center items-center text-center px-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <Header jp="連絡先">Get In Touch</Header>

        <div className="flex justify-center gap-6 flex-wrap">
          {contactLinks.map(({ href, label, icon, target }) => (
            <motion.a
              key={label}
              href={href}
              target={target}
              rel={target === '_blank' ? 'noopener noreferrer' : undefined}
              className="flex items-center gap-3 text-base px-7 py-3.5 border border-line rounded-md text-bone bg-white/[0.02] transition-colors hover:bg-amber hover:text-night hover:border-amber"
              whileHover={{ y: -2, transition: { duration: 0.15 } }}
            >
              <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center">{icon}</span>
              {label}
            </motion.a>
          ))}
        </div>

        <p lang="ja" className="mt-14 text-2xl text-bone-dim">またね！</p>
      </motion.div>
    </section>
  )
}

export default Contact
