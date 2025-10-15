'use client'

import { motion } from 'framer-motion'
import { UserPlus, Search, Video, Award } from 'lucide-react'

export default function HowItWorks() {
  const steps = [
    {
      icon: <UserPlus className="w-8 h-8" />,
      title: 'Connect Wallet',
      description: 'Sign up instantly with your crypto wallet. No lengthy forms or email verification required.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: 'Find Your Match',
      description: 'Browse skills or let our AI match you with the perfect teacher based on your goals and learning style.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: <Video className="w-8 h-8" />,
      title: 'Start Learning',
      description: 'Join live 1-on-1 or group sessions with built-in code collaboration and screen sharing.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Earn Credentials',
      description: 'Complete sessions to mint NFT credentials and build your verified on-chain skill portfolio.',
      color: 'from-yellow-500 to-orange-500',
    },
  ]

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Get started in minutes with our simple 4-step process
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-white/20 to-transparent -translate-x-1/2 z-0"></div>
              )}

              <div className="glass-dark rounded-2xl p-8 text-center relative z-10 hover-lift">
                <div className="relative inline-block mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center`}>
                    <div className="text-white">
                      {step.icon}
                    </div>
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
