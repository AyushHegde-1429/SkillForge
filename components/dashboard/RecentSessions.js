'use client'

import { motion } from 'framer-motion'
import { CheckCircle, Clock, XCircle } from 'lucide-react'

export default function RecentSessions() {
  const sessions = [
    {
      id: 1,
      skill: 'Solidity Smart Contracts',
      teacher: 'Alice.eth',
      date: '2024-10-12',
      duration: '60 min',
      status: 'completed',
      earned: 75,
    },
    {
      id: 2,
      skill: 'React Hooks Deep Dive',
      teacher: 'Bob.eth',
      date: '2024-10-10',
      duration: '90 min',
      status: 'completed',
      earned: 90,
    },
    {
      id: 3,
      skill: 'Web3.js Integration',
      teacher: 'Carol.eth',
      date: '2024-10-15',
      duration: '45 min',
      status: 'upcoming',
      earned: null,
    },
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-400" />
      case 'upcoming':
        return <Clock className="w-5 h-5 text-blue-400" />
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-400" />
      default:
        return null
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-400'
      case 'upcoming':
        return 'bg-blue-500/20 text-blue-400'
      case 'cancelled':
        return 'bg-red-500/20 text-red-400'
      default:
        return 'bg-gray-500/20 text-gray-400'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-dark rounded-xl p-6"
    >
      <h2 className="text-2xl font-bold text-white mb-6">Recent Sessions</h2>
      
      <div className="space-y-4">
        {sessions.map((session) => (
          <div
            key={session.id}
            className="bg-white/5 rounded-lg p-4 hover:bg-white/10 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-white mb-1">{session.skill}</h3>
                <p className="text-sm text-gray-400">with {session.teacher}</p>
              </div>
              {getStatusIcon(session.status)}
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span>{session.date}</span>
                <span>•</span>
                <span>{session.duration}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(session.status)}`}>
                  {session.status}
                </span>
                {session.earned && (
                  <span className="text-yellow-400 font-semibold">+{session.earned} SKILL</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
