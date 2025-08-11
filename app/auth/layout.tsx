'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Shield } from 'lucide-react'

interface AuthLayoutProps {
  children: React.ReactNode
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <motion.header 
        className="flex items-center justify-between p-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link 
          href="/" 
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors group"
        >
          <motion.div
            whileHover={{ x: -2 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <ArrowLeft className="w-4 h-4" />
          </motion.div>
          <span className="font-medium">Back to Home</span>
        </Link>
        
        <div className="flex items-center px-3 py-1 bg-green-50 border border-green-200 rounded-full">
          <Shield className="w-3 h-3 text-green-600 mr-1.5" />
          <span className="text-xs text-green-700 font-medium">
            Secure
          </span>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <motion.div 
          className="w-full max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Clean Card */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
            {children}
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center">
        <p className="text-sm text-gray-500">
          © 2024 Modern Commerce. All rights reserved.
        </p>
      </footer>
    </div>
  )
}