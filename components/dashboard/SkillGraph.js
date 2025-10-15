'use client'

import { motion } from 'framer-motion'
import { Award } from 'lucide-react'

export default function SkillGraph() {
  const skills = [
    { name: 'Solidity', level: 85, color: 'from-purple-500 to-pink-500' },
    { name: 'React', level: 92, color: 'from-blue-500 to-cyan-500' },
    { name: 'Web3.js', level: 78, color: 'from-green-500 to-emerald-500' },
    { name: 'Smart Contracts', level: 88, color: 'from-yellow-500 to-orange-500' },
    { name: 'DeFi', level: 70, color: 'from-red-500 to-rose-500' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-dark rounded-xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Skill Progress</h2>
        <Award className="w-5 h-5 text-purple-400" />
      </div>

      <div className="space-y-4">
        {skills.map((skill, index) => (
          <div key={skill.name}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-medium">{skill.name}</span>
              <span className="text-gray-400 text-sm">{skill.level}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${skill.level}%` }}
                transition={{ delay: index * 0.1, duration: 0.8, ease: 'easeOut' }}
                className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
              />
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold hover:scale-105 transition-transform">
        View All Skills
      </button>
    </motion.div>
  )
}
