import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

export default function Projects() {
  const projects = [
    {
      title: '3D Modeling & Printing',
      description: 'Designed and printed various 3D models using Shapr3D and CAD. Exploring product design and prototyping.',
      tags: ['Shapr3D', '3D Printing', 'CAD', 'Design'],
      image: '🖨️',
      link: '#',
    },
    {
      title: 'DECA Chapter Founder',
      description: 'Founded and currently leading DECA chapter at school. Building a community of business-minded students.',
      tags: ['Leadership', 'Organization', 'Business', 'Entrepreneurship'],
      image: '🏢',
      link: '#',
    },
    {
      title: 'Python & AI Exploration',
      description: 'Learning Python, exploring machine learning, and working on competitive programming problems.',
      tags: ['Python', 'AI/ML', 'Programming', 'Learning'],
      image: '🐍',
      link: '#',
    },
    {
      title: 'Competition Participation',
      description: 'Competed in Waterloo Competition and Kelly Contest. Pushing myself through challenging problems.',
      tags: ['Competitions', 'Problem-Solving', 'Analytics'],
      image: '🏆',
      link: '#',
    },
    {
      title: 'Basketball Coaching',
      description: 'Coached middle school basketball team. Mentoring younger students and building leadership skills.',
      tags: ['Mentorship', 'Leadership', 'Sports'],
      image: '🏀',
      link: '#',
    },
    {
      title: 'Research & Learning',
      description: 'Continuously exploring new domains and technologies. Documenting my learning journey.',
      tags: ['Research', 'Learning', 'Growth', 'Innovation'],
      image: '🔬',
      link: '#',
    },
  ]

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl">
            From 3D models to founding organizations, here's what I've been working on:
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="glass-effect card-hover rounded-xl overflow-hidden group"
            >
              {/* Image Placeholder */}
              <div className="h-40 bg-gradient-to-br from-accent-blue/20 to-accent-cyan/20 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
                {project.image}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 bg-accent-blue/20 text-accent-blue rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <a
                  href={project.link}
                  className="inline-flex items-center gap-2 text-accent-cyan hover:text-accent-blue transition-colors text-sm font-semibold"
                >
                  Learn More <ExternalLink size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Why Stern Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-20 glass-effect p-12 rounded-2xl"
        >
          <h3 className="text-3xl font-bold mb-6 gradient-text">Why NYU Stern?</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-3 text-accent-blue">My Mindset Aligns with Stern's Values</h4>
              <ul className="space-y-3 text-gray-300">
                <li className="flex gap-3">
                  <span className="text-accent-cyan">→</span>
                  <span><strong>IQ + EQ:</strong> I combine analytical thinking with leadership and empathy</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent-cyan">→</span>
                  <span><strong>Entrepreneurial Mindset:</strong> I don't wait for permission—I create</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent-cyan">→</span>
                  <span><strong>Impact-Driven:</strong> Everything I do aims to create value</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-3 text-accent-cyan">What I'll Bring to Stern</h4>
              <ul className="space-y-3 text-gray-300">
                <li className="flex gap-3">
                  <span className="text-accent-blue">→</span>
                  <span><strong>Relentless Drive:</strong> The pusher mentality that gets things done</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent-blue">→</span>
                  <span><strong>Curiosity:</strong> Always exploring, learning, and growing</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent-blue">→</span>
                  <span><strong>Collaboration:</strong> Leadership through influence, not authority</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
