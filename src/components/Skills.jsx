import { motion } from 'framer-motion'
import { icons } from '../constants/icons'
import Header from './Header'
import Badge from './Badge'

const skillGroups = [
  {
    category: "Frameworks",
    items: ["Expo", "React Native", "Flutter", "Laravel"],
    current: ["Expo", "React Native"],
    color: "#e8a24a",
  },
  {
    category: "Languages & Data",
    items: ["TypeScript", "JavaScript", "PHP", "Python", "PostgreSQL", "MySQL"],
    current: ["TypeScript", "JavaScript", "PostgreSQL"],
    color: "#e07a5f",
  },
]

function SkillGroup({ group, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="flex justify-center mb-4">
        <Badge color={group.color} >{group.category}</Badge>
      </div>
      <div className="flex flex-wrap gap-3 justify-center">
        {group.items.map((skill) => (
          <span
            key={skill}
            className="card flex items-center gap-2 px-3.5 py-2 rounded-md font-mono text-[13px] text-bone-dim"
          >
            {icons[skill] && (
              <span className="w-4 h-4 flex-shrink-0" style={{ filter: 'brightness(0) invert(0.85)' }}>{icons[skill]}</span>
            )}
            {skill}
            {group.current?.includes(skill) && (
              <span className="date-stamp text-[10px] ml-1">now</span>
            )}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

function Skills() {
  return (
    <section id="skills" aria-label="Skills" className="min-h-screen flex flex-col justify-center items-center px-8">
      <div className="max-w-4xl w-full text-center">
        <Header jp="スキル">Skills</Header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {skillGroups.map((group, i) => (
            <SkillGroup key={group.category} group={group} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
