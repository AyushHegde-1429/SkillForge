'use client'

import { motion } from 'framer-motion'
import { Star, Clock, DollarSign, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function SkillCard({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.05 }}
      className="glass-dark rounded-xl overflow-hidden hover-lift cursor-pointer group"
    >
      {/* Image/Icon */}
      <div className="h-48 bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-8xl">
        {skill.image}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Level Badge */}
        <span className="inline-block px-3 py-1 bg-purple-500/20 text-purple-400 text-xs font-semibold rounded-full mb-3">
          {skill.level}
        </span>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
          {skill.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {skill.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {skill.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="px-2 py-1 bg-white/5 text-gray-400 text-xs rounded">
              {tag}
            </span>
          ))}
        </div>

        {/* Teacher & Rating */}
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/10">
          <span className="text-sm text-gray-400">by {skill.teacher}</span>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-white font-semibold">{skill.rating}</span>
            <span className="text-gray-400 text-sm">({skill.reviews})</span>
          </div>
        </div>

        {/* Price & Duration */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-green-400">
              <DollarSign className="w-4 h-4" />
              <span className="font-semibold">{skill.price}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-400">
              <Clock className="w-4 h-4" />
              <span className="text-sm">{skill.duration}m</span>
            </div>
          </div>

          <Link href={`/skills/${skill.id}`}>
            <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-2 rounded-lg hover:scale-110 transition-transform">
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
