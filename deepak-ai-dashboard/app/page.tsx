"use client"

import { useState, useEffect } from 'react'

export default function Home() {
  const [isListening, setIsListening] = useState(false)
  const [currentTime, setCurrentTime] = useState('')
  const [greeting, setGreeting] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const hours = now.getHours()
      setCurrentTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }))
      
      if (hours < 12) setGreeting('Good Morning')
      else if (hours < 18) setGreeting('Good Afternoon')
      else setGreeting('Good Evening')
    }
    
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  const toggleVoice = () => {
    setIsListening(!isListening)
    if (!isListening) {
      setTimeout(() => setIsListening(false), 3000)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0015] via-[#1a0b2e] to-[#16001e] relative overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse delay-500"></div>

      {/* Main Container */}
      <div className="relative z-10 container mx-auto px-4 py-8 pb-24">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              {greeting}, Deepak
            </h1>
            <p className="text-gray-400 mt-1">Your AI Business Assistant is ready</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-white">{currentTime}</div>
            <div className="text-sm text-gray-400">Thursday, Nov 13, 2025</div>
          </div>
        </div>

        {/* Voice Assistant Card */}
        <div className="mb-8 backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl hover:shadow-purple-500/50 transition-all duration-300">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex-1 min-w-[250px]">
              <h2 className="text-2xl font-bold text-yellow-400 mb-2">Hey Deepak Assistant</h2>
              <p className="text-gray-300 mb-4">
                {isListening ? "🎤 Listening... Speak your command" : "Tap to activate voice command (Hindi/English/Hinglish)"}
              </p>
              <div className="flex gap-3 flex-wrap">
                <span className="px-4 py-2 bg-purple-600/30 rounded-full text-sm text-purple-200 border border-purple-500/50">
                  Voice Control
                </span>
                <span className="px-4 py-2 bg-blue-600/30 rounded-full text-sm text-blue-200 border border-blue-500/50">
                  Auto-Complete Tasks
                </span>
                <span className="px-4 py-2 bg-yellow-600/30 rounded-full text-sm text-yellow-200 border border-yellow-500/50">
                  2 Min Response
                </span>
              </div>
            </div>
            <button 
              onClick={toggleVoice}
              className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
                isListening 
                  ? 'bg-gradient-to-br from-red-500 to-pink-600 animate-pulse shadow-lg shadow-red-500/50' 
                  : 'bg-gradient-to-br from-purple-600 to-blue-600 hover:shadow-lg hover:shadow-purple-500/50'
              }`}
            >
              <span className="text-4xl">{isListening ? '🎙️' : '🎤'}</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Daily Earnings */}
          <div className="backdrop-blur-xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl p-6 border border-yellow-500/30 hover:scale-105 transition-transform duration-300">
            <div className="flex justify-between items-start mb-4">
              <div className="text-4xl">💰</div>
              <div className="px-3 py-1 bg-green-500/30 rounded-full text-xs text-green-300 border border-green-500/50">
                +12.5%
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">₹8,450</div>
            <div className="text-sm text-gray-300">Today&apos;s Earnings</div>
          </div>

          {/* Active Projects */}
          <div className="backdrop-blur-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl p-6 border border-purple-500/30 hover:scale-105 transition-transform duration-300">
            <div className="flex justify-between items-start mb-4">
              <div className="text-4xl">📊</div>
              <div className="px-3 py-1 bg-purple-500/30 rounded-full text-xs text-purple-300 border border-purple-500/50">
                5 Active
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">12</div>
            <div className="text-sm text-gray-300">Active Projects</div>
          </div>

          {/* Loyal Clients */}
          <div className="backdrop-blur-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl p-6 border border-blue-500/30 hover:scale-105 transition-transform duration-300">
            <div className="flex justify-between items-start mb-4">
              <div className="text-4xl">👥</div>
              <div className="px-3 py-1 bg-blue-500/30 rounded-full text-xs text-blue-300 border border-blue-500/50">
                +8 New
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">47</div>
            <div className="text-sm text-gray-300">Loyal Clients</div>
          </div>

          {/* Tasks Completed */}
          <div className="backdrop-blur-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl p-6 border border-green-500/30 hover:scale-105 transition-transform duration-300">
            <div className="flex justify-between items-start mb-4">
              <div className="text-4xl">✅</div>
              <div className="px-3 py-1 bg-green-500/30 rounded-full text-xs text-green-300 border border-green-500/50">
                Auto
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">28</div>
            <div className="text-sm text-gray-300">Tasks Today</div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Analytics */}
          <div className="lg:col-span-2 space-y-6">
            {/* Meet Your Loyal Fans */}
            <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-6">
                Meet Your Loyal Fans
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="backdrop-blur-lg bg-purple-600/20 rounded-2xl p-6 border border-purple-500/30">
                  <div className="text-6xl font-bold text-white mb-2">2%</div>
                  <div className="text-gray-300 mb-4">of listeners</div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-[18%] bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"></div>
                  </div>
                  <div className="text-sm text-gray-400 mt-2">Generate 18%+ of streams</div>
                </div>
                <div className="backdrop-blur-lg bg-blue-600/20 rounded-2xl p-6 border border-blue-500/30">
                  <div className="text-6xl font-bold text-white mb-2">85%</div>
                  <div className="text-gray-300 mb-4">engagement rate</div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-[85%] bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"></div>
                  </div>
                  <div className="text-sm text-gray-400 mt-2">Active daily users</div>
                </div>
              </div>
            </div>

            {/* Grow Your Fanbase */}
            <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent mb-6">
                Grow Your Fanbase
              </h2>
              <div className="space-y-4">
                {[
                  { name: 'Instagram Followers', value: 12500, growth: '+450', color: 'from-pink-500 to-rose-500' },
                  { name: 'YouTube Subscribers', value: 8900, growth: '+320', color: 'from-red-500 to-orange-500' },
                  { name: 'Email List', value: 5600, growth: '+180', color: 'from-blue-500 to-cyan-500' },
                  { name: 'Fiverr Reviews', value: 234, growth: '+12', color: 'from-green-500 to-emerald-500' }
                ].map((item, idx) => (
                  <div key={idx} className="backdrop-blur-lg bg-white/5 rounded-xl p-4 border border-white/10 hover:border-white/30 transition-all">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300">{item.name}</span>
                      <span className="text-green-400 text-sm font-semibold">{item.growth}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-2xl font-bold text-white">{item.value.toLocaleString()}</div>
                      <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className={`h-full bg-gradient-to-r ${item.color} rounded-full`} style={{width: '70%'}}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Details */}
            <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
              <h2 className="text-2xl font-bold text-yellow-400 mb-6">Performance Details</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Saves', value: '1.2K', icon: '💾' },
                  { label: 'Playlist Adds', value: '856', icon: '➕' },
                  { label: 'Shares', value: '432', icon: '🔗' },
                  { label: 'Likes', value: '3.4K', icon: '❤️' }
                ].map((stat, idx) => (
                  <div key={idx} className="backdrop-blur-lg bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-xl p-4 border border-purple-500/30 text-center">
                    <div className="text-3xl mb-2">{stat.icon}</div>
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Quick Actions & Recommendations */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 border border-white/20 shadow-2xl">
              <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                {[
                  { text: 'Pitch a Song', icon: '🎵', color: 'from-purple-600 to-blue-600' },
                  { text: 'Create Blog Post', icon: '✍️', color: 'from-yellow-600 to-orange-600' },
                  { text: 'Apply to Gigs', icon: '💼', color: 'from-green-600 to-emerald-600' },
                  { text: 'Generate Report', icon: '📊', color: 'from-pink-600 to-rose-600' },
                  { text: 'Upload Content', icon: '📤', color: 'from-blue-600 to-cyan-600' }
                ].map((action, idx) => (
                  <button key={idx} className={`w-full bg-gradient-to-r ${action.color} hover:shadow-lg hover:shadow-purple-500/50 rounded-xl p-4 text-white font-semibold transition-all duration-300 hover:scale-105 flex items-center gap-3`}>
                    <span className="text-2xl">{action.icon}</span>
                    <span>{action.text}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* You Might Like */}
            <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 border border-white/20 shadow-2xl">
              <h3 className="text-xl font-bold text-white mb-4">You Might Like</h3>
              <div className="space-y-3">
                {[
                  { title: 'Pop Rising', subtitle: 'Trending playlist', color: 'bg-purple-600/30' },
                  { title: 'Freelance Tips', subtitle: 'New course', color: 'bg-blue-600/30' },
                  { title: 'AI Tools 2025', subtitle: 'Must-have tools', color: 'bg-yellow-600/30' }
                ].map((item, idx) => (
                  <div key={idx} className={`${item.color} backdrop-blur-lg rounded-xl p-4 border border-white/20 hover:border-white/40 transition-all cursor-pointer`}>
                    <div className="font-semibold text-white">{item.title}</div>
                    <div className="text-sm text-gray-300">{item.subtitle}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Earnings Timeline */}
            <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-6 border border-white/20 shadow-2xl">
              <h3 className="text-xl font-bold text-white mb-4">Earnings Timeline</h3>
              <div className="space-y-3">
                {[
                  { time: '2 hours ago', amount: '₹1,200', source: 'Fiverr Order', color: 'text-green-400' },
                  { time: '5 hours ago', amount: '₹850', source: 'Upwork Project', color: 'text-blue-400' },
                  { time: 'Yesterday', amount: '₹3,400', source: 'YouTube Revenue', color: 'text-red-400' }
                ].map((earning, idx) => (
                  <div key={idx} className="backdrop-blur-lg bg-white/5 rounded-xl p-3 border border-white/10">
                    <div className="flex justify-between items-center mb-1">
                      <span className={`font-bold ${earning.color}`}>{earning.amount}</span>
                      <span className="text-xs text-gray-400">{earning.time}</span>
                    </div>
                    <div className="text-sm text-gray-300">{earning.source}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 backdrop-blur-xl bg-black/40 border-t border-white/20 p-4 z-50">
          <div className="container mx-auto flex justify-around items-center max-w-2xl">
            {[
              { icon: '🏠', label: 'Home', active: true },
              { icon: '🔍', label: 'Search', active: false },
              { icon: '📊', label: 'Analytics', active: false },
              { icon: '💼', label: 'Projects', active: false },
              { icon: '⚙️', label: 'Settings', active: false }
            ].map((nav, idx) => (
              <button key={idx} className={`flex flex-col items-center gap-1 transition-all ${nav.active ? 'text-yellow-400' : 'text-gray-400 hover:text-white'}`}>
                <span className="text-2xl">{nav.icon}</span>
                <span className="text-xs">{nav.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
