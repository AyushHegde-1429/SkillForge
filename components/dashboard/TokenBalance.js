'use client'

import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function TokenBalance({ token, balance, change, icon, gradient }) {
  const isPositive = change.startsWith('+')

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      className="glass-dark rounded-xl p-6 hover-lift cursor-pointer"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center`}>
          {icon}
        </div>
        <div className={`flex items-center gap-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span className="text-sm font-semibold">{change}</span>
        </div>
      </div>
      <h3 className="text-3xl font-bold text-white mb-1">{balance}</h3>
      <p className="text-gray-400 font-medium">${token} Tokens</p>
    </motion.div>
  )
}
