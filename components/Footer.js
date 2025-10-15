'use client'

import Link from 'next/link'
import { Zap, Twitter, Github, MessageCircle, Mail } from 'lucide-react'

export default function Footer() {
  const footerLinks = {
    Product: [
      { label: 'Explore Skills', href: '/explore' },
      { label: 'Teach', href: '/teach' },
      { label: 'Events', href: '/events' },
      { label: 'Credentials', href: '/credentials' },
    ],
    Resources: [
      { label: 'Documentation', href: '/docs' },
      { label: 'API', href: '/api' },
      { label: 'Blog', href: '/blog' },
      { label: 'Whitepaper', href: '/whitepaper' },
    ],
    Company: [
      { label: 'About', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy', href: '/privacy' },
    ],
    Community: [
      { label: 'Discord', href: 'https://discord.gg/skillforge' },
      { label: 'Twitter', href: 'https://twitter.com/skillforge' },
      { label: 'GitHub', href: 'https://github.com/skillforge' },
      { label: 'Forum', href: '/forum' },
    ],
  }

  return (
    <footer className="bg-gray-900 border-t border-white/10 pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold gradient-text">SkillForge</span>
            </Link>
            <p className="text-gray-400 mb-6">
              Building the future of decentralized education, one skill at a time.
            </p>
            <div className="flex gap-4">
              <a href="https://twitter.com" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <Twitter className="w-5 h-5 text-gray-400" />
              </a>
              <a href="https://github.com" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <Github className="w-5 h-5 text-gray-400" />
              </a>
              <a href="https://discord.com" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <MessageCircle className="w-5 h-5 text-gray-400" />
              </a>
              <a href="mailto:hello@skillforge.io" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <Mail className="w-5 h-5 text-gray-400" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-bold mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2024 SkillForge. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/cookies" className="text-gray-400 hover:text-white transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
