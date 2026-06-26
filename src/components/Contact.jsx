import { motion } from 'framer-motion'
import { Mail, Instagram, MessageCircle, ArrowRight } from 'lucide-react'

export default function Contact() {
  const contacts = [
    {
      icon: Instagram,
      label: 'Instagram',
      value: '@itseileenyang',
      href: 'https://instagram.com/itseileenyang',
      color: 'from-pink-500 to-purple-500',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'your-email@example.com',
      href: 'mailto:your-email@example.com',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: '+1 (XXX) XXX-XXXX',
      href: 'https://wa.me/your-number',
      color: 'from-green-500 to-emerald-500',
    },
  ]

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/2 left-1/4 w-96 h-96 bg-accent-purple/20 rounded-full blur-3xl"
        />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Have a question? Want to collaborate? Or just want to chat about 3D printing and entrepreneurship? Reach out!
          </p>
        </motion.div>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {contacts.map((contact, index) => {
            const Icon = contact.icon
            return (
              <motion.a
                key={index}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="glass-effect card-hover p-8 rounded-xl text-center group"
              >
                <div className={`inline-block p-4 bg-gradient-to-r ${contact.color} rounded-lg mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{contact.label}</h3>
                <p className="text-gray-400 mb-4">{contact.value}</p>
                <div className="flex items-center justify-center gap-2 text-accent-cyan group-hover:text-accent-blue transition-colors">
                  <span className="text-sm font-semibold">Get in Touch</span>
                  <ArrowRight size={16} />
                </div>
              </motion.a>
            )
          })}
        </div>

        {/* Email CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="glass-effect p-12 rounded-2xl text-center"
        >
          <h3 className="text-2xl font-bold mb-4">Ready to chat?</h3>
          <p className="text-gray-400 mb-6 max-w-xl mx-auto">
            Whether you're from NYU Stern, a potential collaborator, or just curious about what I'm building—I'd love to hear from you.
          </p>
          <a href="mailto:your-email@example.com" className="btn-primary inline-block">
            Send Me an Email
          </a>
        </motion.div>

        {/* Footer Message */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center text-gray-500 text-sm mt-12"
        >
          P.S. I check my messages regularly. Expect a response within 24 hours! 🚀
        </motion.p>
      </div>
    </section>
  )
}
