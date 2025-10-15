'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function StatsCounter() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const stats = [
    { value: '50K+', label: 'Active Learners', color: 'from-blue-400 to-cyan-400' },
    { value: '5K+', label: 'Expert Teachers', color: 'from-purple-400 to-pink-400' },
    { value: '200K+', label: 'Sessions Completed', color: 'from-green-400 to-emerald-400' },
    { value: '$2M+', label: 'Earned by Teachers', color: 'from-yellow-400 to-orange-400' },
  ]

  if (!mounted) return null

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
          className="text-center"
        >
          <div className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
            {stat.value}
          </div>
          <div className="text-gray-400 font-medium">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  )
}
