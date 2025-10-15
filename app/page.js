'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  BookOpen, Users, Award, TrendingUp, Zap, Shield, 
  Globe, Cpu, ArrowRight, Sparkles, Target, Trophy
} from 'lucide-react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import StatsCounter from '@/components/StatsCounter'
import FeatureCard from '@/components/FeatureCard'
import HowItWorks from '@/components/HowItWorks'
import Footer from '@/components/Footer'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-6 py-2 mb-8"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-purple-300 text-sm font-medium">The Future of Learning is Here</span>
            </motion.div>

            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              <span className="gradient-text">Decentralized</span>
              <br />
              <span className="text-white">P2P Learning</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Learn from experts worldwide. Teach and earn crypto. Build verifiable on-chain credentials. 
              Join the revolution in skill-based education.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/explore">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 neon-button flex items-center gap-2"
                >
                  Start Learning
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>

              <Link href="/teach">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-semibold text-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  Become a Teacher
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-20"
          >
            <StatsCounter />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why Choose <span className="gradient-text">SkillForge</span>?
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Revolutionary features that set us apart from traditional learning platforms
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Zap className="w-8 h-8" />}
              title="Earn While Teaching"
              description="Get rewarded in $SKILL tokens for every session. Mentors earn 1.5x rewards with bonus multipliers for consistent teaching."
              gradient="from-yellow-500 to-orange-500"
            />
            
            <FeatureCard
              icon={<Award className="w-8 h-8" />}
              title="NFT Credentials"
              description="Earn verifiable, soulbound NFT credentials for every skill learned. Build your on-chain resume that employers trust."
              gradient="from-purple-500 to-pink-500"
            />
            
            <FeatureCard
              icon={<Shield className="w-8 h-8" />}
              title="Secure Escrow"
              description="Smart contract-based payment system ensures fair compensation. Money released only after session completion."
              gradient="from-blue-500 to-cyan-500"
            />
            
            <FeatureCard
              icon={<Users className="w-8 h-8" />}
              title="AI Matchmaking"
              description="Advanced algorithm pairs you with perfect learning partners based on skills, timezone, and learning style."
              gradient="from-green-500 to-emerald-500"
            />
            
            <FeatureCard
              icon={<Trophy className="w-8 h-8" />}
              title="Hackathon Ready"
              description="Join decentralized hackathons with pre-event bootcamps, team formation, and retroactive funding mechanisms."
              gradient="from-red-500 to-rose-500"
            />
            
            <FeatureCard
              icon={<Globe className="w-8 h-8" />}
              title="Global Community"
              description="Connect with learners and teachers from 150+ countries. Cross-pollinate knowledge across domains."
              gradient="from-indigo-500 to-violet-500"
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <HowItWorks />

      {/* Tri-Token Economy */}
      <section className="py-20 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Tri-Token <span className="gradient-text">Economy</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              A sophisticated token system powering the entire ecosystem
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* SKILL Token */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-dark rounded-2xl p-8 hover-lift"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mb-6 pulse-glow">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">$SKILL Token</h3>
              <p className="text-gray-300 mb-4">
                Primary utility token earned through teaching, mentoring, and content creation. 
                Spend on booking sessions or convert to LEARN credits.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li>• 10 SKILL per hour of teaching</li>
                <li>• 1.5x multiplier for mentoring</li>
                <li>• Streak bonuses every 7 days</li>
              </ul>
            </motion.div>

            {/* LEARN Token */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-dark rounded-2xl p-8 hover-lift"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mb-6 pulse-glow">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">$LEARN Credits</h3>
              <p className="text-gray-300 mb-4">
                Non-transferable credits consumed when booking learning sessions. 
                1:1 conversion with SKILL tokens ensures fair pricing.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li>• Soulbound (non-transferable)</li>
                <li>• 1:1 conversion from SKILL</li>
                <li>• Used for session bookings</li>
              </ul>
            </motion.div>

            {/* FORGE Token */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-dark rounded-2xl p-8 hover-lift"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center mb-6 pulse-glow">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">$FORGE Token</h3>
              <p className="text-gray-300 mb-4">
                Governance token for platform decisions. Stake to vote on curriculum standards, 
                dispute resolution, and ecosystem upgrades.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li>• Voting on platform decisions</li>
                <li>• Staking rewards (5% APY)</li>
                <li>• Time-weighted voting power</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-dark rounded-3xl p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Start Your Journey?
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Join thousands of learners and teachers building the future of education
              </p>
              <Link href="/dashboard">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-10 py-5 rounded-xl font-bold text-lg shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 neon-button inline-flex items-center gap-2"
                >
                  Launch Dashboard
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
