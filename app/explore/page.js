'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Star, Clock, DollarSign, TrendingUp, Code, Palette, Database, Globe } from 'lucide-react'
import Navbar from '@/components/Navbar'
import SkillCard from '@/components/explore/SkillCard'
import CategoryFilter from '@/components/explore/CategoryFilter'

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', label: 'All Skills', icon: <Globe className="w-5 h-5" /> },
    { id: 'web3', label: 'Web3 & Blockchain', icon: <Database className="w-5 h-5" /> },
    { id: 'development', label: 'Development', icon: <Code className="w-5 h-5" /> },
    { id: 'design', label: 'Design', icon: <Palette className="w-5 h-5" /> },
  ]

  const skills = [
    {
      id: 1,
      title: 'Solidity Smart Contracts',
      teacher: 'Alice.eth',
      rating: 4.9,
      reviews: 127,
      price: 50,
      duration: 60,
      category: 'web3',
      level: 'Intermediate',
      image: '🔷',
      description: 'Master Solidity development with hands-on smart contract building',
      tags: ['Solidity', 'Ethereum', 'Smart Contracts'],
    },
    {
      id: 2,
      title: 'React & Next.js Mastery',
      teacher: 'Bob.eth',
      rating: 4.8,
      reviews: 203,
      price: 40,
      duration: 90,
      category: 'development',
      level: 'Advanced',
      image: '⚛️',
      description: 'Build modern web apps with React and Next.js best practices',
      tags: ['React', 'Next.js', 'TypeScript'],
    },
    {
      id: 3,
      title: 'Web3 UI/UX Design',
      teacher: 'Carol.eth',
      rating: 5.0,
      reviews: 89,
      price: 45,
      duration: 75,
      category: 'design',
      level: 'Beginner',
      image: '🎨',
      description: 'Design beautiful and intuitive Web3 user interfaces',
      tags: ['Figma', 'UI/UX', 'Web3'],
    },
    {
      id: 4,
      title: 'DeFi Protocol Development',
      teacher: 'David.eth',
      rating: 4.7,
      reviews: 156,
      price: 60,
      duration: 120,
      category: 'web3',
      level: 'Advanced',
      image: '💰',
      description: 'Learn to build decentralized finance protocols from scratch',
      tags: ['DeFi', 'Solidity', 'Finance'],
    },
    {
      id: 5,
      title: 'NFT Marketplace Creation',
      teacher: 'Eve.eth',
      rating: 4.9,
      reviews: 178,
      price: 55,
      duration: 90,
      category: 'web3',
      level: 'Intermediate',
      image: '🖼️',
      description: 'Build your own NFT marketplace with smart contracts',
      tags: ['NFTs', 'IPFS', 'Web3'],
    },
    {
      id: 6,
      title: 'Full-Stack Web3 Development',
      teacher: 'Frank.eth',
      rating: 4.8,
      reviews: 234,
      price: 70,
      duration: 120,
      category: 'development',
      level: 'Advanced',
      image: '🚀',
      description: 'Comprehensive Web3 full-stack development bootcamp',
      tags: ['React', 'Solidity', 'ethers.js'],
    },
  ]

  const filteredSkills = skills.filter(skill => {
    const matchesSearch = skill.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         skill.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || skill.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <Navbar />
      
      <div className="pt-24 px-4 pb-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="gradient-text">Explore</span> <span className="text-white">Skills</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Discover thousands of expert-led sessions across Web3, development, design, and more
            </p>
          </motion.div>

          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="glass-dark rounded-2xl p-6">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search Bar */}
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search skills, teachers, or tags..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>

                {/* Filter Button */}
                <button className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white hover:bg-white/10 transition-colors flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  <span className="font-semibold">Filters</span>
                </button>
              </div>

              {/* Categories */}
              <div className="mt-6 flex flex-wrap gap-3">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    {category.icon}
                    {category.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Results Count */}
          <div className="mb-6 flex items-center justify-between">
            <p className="text-gray-400">
              Found <span className="text-white font-semibold">{filteredSkills.length}</span> skills
            </p>
            <select className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500">
              <option>Most Popular</option>
              <option>Highest Rated</option>
              <option>Lowest Price</option>
              <option>Newest</option>
            </select>
          </div>

          {/* Skills Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredSkills.map((skill, index) => (
              <SkillCard key={skill.id} skill={skill} index={index} />
            ))}
          </motion.div>

          {/* Load More */}
          {filteredSkills.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-12 text-center"
            >
              <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold transition-colors">
                Load More Skills
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
