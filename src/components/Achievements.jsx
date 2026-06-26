import { motion } from 'framer-motion'
import { Award, BookOpen, Users, Trophy, Code, Briefcase } from 'lucide-react'

export default function Achievements() {
  const achievements = [
    {
      icon: BookOpen,
      category: 'Academic',
      title: 'Strong Academics',
      description: 'Averaging 7/8 across most subjects. Completed PAT (Predictive Analytics Test).',
    },
    {
      icon: Users,
      category: 'Leadership',
      title: 'DECA Founder',
      description: 'Founded DECA chapter at school through persistent follow-up and vision. Currently building the community.',
    },
    {
      icon: Trophy,
      category: 'Competitions',
      title: 'Competition Participant',
      description: 'Completed Waterloo Competition and Kelly Contest. Constantly seeking challenges to grow.',
    },
    {
      icon: Code,
      category: 'Technical',
      title: 'Maker & Builder',
      description: 'Skilled in 3D modeling (Shapr3D), CAD, 3D printing. Learning Python and exploring AI/ML.',
    },
    {
      icon: Users,
      category: 'Mentorship',
      title: 'Basketball Coach',
      description: 'Coached middle school basketball team. Passionate about mentoring younger students.',
    },
    {
      icon: Briefcase,
      category: 'Experience',
      title: 'Diverse Experience',
      description: 'Ticketing services, event coordination, staff work. Comfortable in any environment.',
    },
  ]

  return (
    <section id="achievements" className="section-padding relative overflow-hidden">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Achievements</span> & <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl">
            Evidence of impact, not just ambition. Here's what I've accomplished:
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="glass-effect card-hover p-6 rounded-xl group"
              >
                <div className="flex items-start justify-between mb-4">
                  <Icon size={28} className="text-accent-cyan group-hover:text-accent-blue transition-colors" />
                  <span className="text-xs font-semibold text-accent-blue/70 uppercase tracking-wider">
                    {achievement.category}
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-2">{achievement.title}</h3>
                <p className="text-gray-400 text-sm">{achievement.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 grid md:grid-cols-4 gap-6"
        >
          {[
            { label: 'Competitions', value: '2+' },
            { label: 'Organizations', value: '3+' },
            { label: 'Skills', value: '10+' },
            { label: 'Drive Level', value: '∞' },
          ].map((stat, index) => (
            <div key={index} className="glass-effect p-6 rounded-xl text-center">
              <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
              <p className="text-gray-400">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
