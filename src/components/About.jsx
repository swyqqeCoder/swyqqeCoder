import { motion } from 'framer-motion'
import { Lightbulb, Zap, Target } from 'lucide-react'

export default function About() {
  const traits = [
    {
      icon: Lightbulb,
      title: 'Curious',
      description: 'I explore everything—from Python to 3D modeling. If it interests me, I dive deep.',
    },
    {
      icon: Zap,
      title: 'Driven',
      description: 'The "pusher mentality." I don\'t wait for permission. I see something, I go for it.',
    },
    {
      icon: Target,
      title: 'Creator',
      description: 'I build things. CAD, 3D printing, code, organizations. Turning ideas into reality.',
    },
  ]

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl">
            I'm Tanav, a high school student from a non-American school system. Here's what drives me:
          </p>
        </motion.div>

        {/* Main Story */}
        <div className="grid md:grid-cols-2 gap-12 mb-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-300 leading-relaxed">
              I'm not your typical student. While I maintain strong academics (averaging 7/8 across subjects), my real education happens outside the classroom. I'm constantly exploring, building, and pushing myself to learn new things.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              My unique thing? <span className="text-accent-cyan font-semibold">The pusher mentality.</span> My dad's a businessman, and I inherited that drive. When I want something, I don't just ask once—I keep pushing, keep nagging, keep following up until it happens. That's how I founded the DECA chapter at my school. That's how I get things done.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              I'm not lazy. I'm curious, I'm open, and I take ownership of my goals. Whether it's 3D modeling, Python, or starting a business club, if I'm interested, I'm all in.
            </p>
          </motion.div>

          {/* Placeholder Image Area */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-effect p-8 rounded-2xl aspect-square flex items-center justify-center"
          >
            <div className="text-center">
              <div className="text-6xl mb-4">🚀</div>
              <p className="text-gray-400">Portfolio Image</p>
              <p className="text-sm text-gray-500 mt-2">(Placeholder - Your photo here)</p>
            </div>
          </motion.div>
        </div>

        {/* Three Pillars */}
        <div className="grid md:grid-cols-3 gap-6">
          {traits.map((trait, index) => {
            const Icon = trait.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-effect card-hover p-8 rounded-xl"
              >
                <Icon size={32} className="text-accent-blue mb-4" />
                <h3 className="text-xl font-bold mb-3">{trait.title}</h3>
                <p className="text-gray-400">{trait.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
