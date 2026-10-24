import { motion } from 'framer-motion'
import Header from './Header'
import { projects } from '../data/projects'

function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="card text-left transition-shadow hover:shadow-[0_10px_40px_rgba(232,162,74,0.12)]"
      style={{
        borderRadius: 10,
        padding: '26px 26px',
        position: 'relative',
        minHeight: 160,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
      }}
    >
      {project.tag && (
        <span style={{
          alignSelf: 'flex-start',
          fontSize: 10,
          padding: '2px 8px',
          borderRadius: 10,
          background: 'transparent',
          color: '#e8a24a',
          border: '1px solid rgba(232,162,74,0.4)',
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
        }}>
          {project.tag}
        </span>
      )}

      <h3
        style={{
          fontSize: 30,
          margin: 0,
          color: '#efe6da',
        }}
      >
        {project.name}
      </h3>

      <p style={{ fontSize: 15, color: '#b3a698', margin: 0, lineHeight: 1.6 }}>
        {project.description}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto' }}>
        {project.stack.map(tech => (
          <span
            key={tech}
            style={{
              fontSize: 11,
              padding: '2px 8px',
              borderRadius: 4,
              fontFamily: 'var(--font-mono)',
              border: '1px solid rgba(239,230,218,0.12)',
              color: '#b3a698',
              background: 'rgba(239,230,218,0.03)',
            }}
          >
            {tech}
          </span>
        ))}
      </div>

      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          fontSize: 14,
          color: '#e8a24a',
          textDecoration: 'none',
          fontWeight: 600,
          letterSpacing: 0.3,
          alignSelf: 'flex-start',
        }}
      >
        → {project.linkLabel}
      </a>
    </motion.div>
  )
}

function Projects() {
  return (
    <section id="projects" aria-label="Side projects" className="min-h-screen flex flex-col justify-center items-center py-20 text-center">
      <Header jp="プロジェクト" subtitle="A selection of things I've built outside of work (syok sendiri)">Side Projects</Header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 max-w-[828px]">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}

export default Projects
