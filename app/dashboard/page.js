'use client'

import { useState, useEffect } from 'react'
import { useAccount } from 'wagmi'
import { motion } from 'framer-motion'
import { 
  TrendingUp, Award, Clock, Users, Zap, BookOpen, 
  Target, Trophy, Calendar, ArrowUpRight 
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import TokenBalance from '@/components/dashboard/TokenBalance'
import RecentSessions from '@/components/dashboard/RecentSessions'
import SkillGraph from '@/components/dashboard/SkillGraph'
import TeachingStats from '@/components/dashboard/TeachingStats'

export default function Dashboard() {
  const { address, isConnected } = useAccount()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
        <Navbar />
        <div className="pt-32 px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Connect Your Wallet</h1>
          <p className="text-gray-400">Please connect your wallet to access the dashboard</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <Navbar />
      
      <div className="pt-24 px-4 pb-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
              Welcome Back! 👋
            </h1>
            <p className="text-gray-400 text-lg">
              {address?.slice(0, 6)}...{address?.slice(-4)}
            </p>
          </motion.div>

          {/* Token Balances */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <TokenBalance
              token="SKILL"
              balance="1,250"
              change="+12.5%"
              icon={<Zap className="w-6 h-6" />}
              gradient="from-yellow-400 to-orange-500"
            />
            <TokenBalance
              token="LEARN"
              balance="850"
              change="+8.3%"
              icon={<BookOpen className="w-6 h-6" />}
              gradient="from-blue-400 to-purple-500"
            />
            <TokenBalance
              token="FORGE"
              balance="500"
              change="+15.2%"
              icon={<Target className="w-6 h-6" />}
              gradient="from-purple-400 to-pink-500"
            />
          </div>

          {/* Quick Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="glass-dark rounded-xl p-6 hover-lift"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-green-400" />
                </div>
                <span className="text-green-400 text-sm font-semibold">+23%</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">42</h3>
              <p className="text-gray-400 text-sm">Sessions Completed</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="glass-dark rounded-xl p-6 hover-lift"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-blue-400" />
                </div>
                <span className="text-blue-400 text-sm font-semibold">+3</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">18</h3>
              <p className="text-gray-400 text-sm">NFT Credentials</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="glass-dark rounded-xl p-6 hover-lift"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-purple-400" />
                </div>
                <span className="text-purple-400 text-sm font-semibold">+5h</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">127h</h3>
              <p className="text-gray-400 text-sm">Total Learning Time</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="glass-dark rounded-xl p-6 hover-lift"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-orange-400" />
                </div>
                <span className="text-orange-400 text-sm font-semibold">7 days</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">12</h3>
              <p className="text-gray-400 text-sm">Current Streak</p>
            </motion.div>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Recent Sessions */}
              <RecentSessions />

              {/* Teaching Stats */}
              <TeachingStats />
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Skill Graph */}
              <SkillGraph />

              {/* Upcoming Sessions */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-dark rounded-xl p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white">Upcoming Sessions</h2>
                  <Calendar className="w-5 h-5 text-gray-400" />
                </div>
                
                <div className="space-y-4">
                  {[
                    { skill: 'React Hooks', time: 'Today, 3:00 PM', teacher: 'Alice.eth' },
                    { skill: 'Solidity Basics', time: 'Tomorrow, 10:00 AM', teacher: 'Bob.eth' },
                    { skill: 'Web3.js', time: 'Thu, 2:00 PM', teacher: 'Carol.eth' },
                  ].map((session, idx) => (
                    <div key={idx} className="bg-white/5 rounded-lg p-4 hover:bg-white/10 transition-colors cursor-pointer">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-white">{session.skill}</h3>
                        <ArrowUpRight className="w-4 h-4 text-gray-400" />
                      </div>
                      <p className="text-sm text-gray-400 mb-1">{session.time}</p>
                      <p className="text-sm text-purple-400">with {session.teacher}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-dark rounded-xl p-6"
              >
                <h2 className="text-xl font-bold text-white mb-6">Quick Actions</h2>
                
                <div className="space-y-3">
                  <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold hover:scale-105 transition-transform">
                    Book a Session
                  </button>
                  <button className="w-full bg-white/10 text-white py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors">
                    Start Teaching
                  </button>
                  <button className="w-full bg-white/10 text-white py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors">
                    View Credentials
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
