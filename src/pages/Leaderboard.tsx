import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Button from '../components/Button'
import Card from '../components/Card'
import { LeaderboardEntry } from '../types/game'

const Leaderboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'global' | 'friends' | 'personal'>('global')
  const [timeFilter, setTimeFilter] = useState<'today' | 'week' | 'month' | 'all'>('all')
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)
  
  // Generate mock leaderboard data
  const generateMockData = (): LeaderboardEntry[] => {
    const names = [
      'Alex Chen', 'Sarah Johnson', 'Mike Rodriguez', 'Emma Wilson', 'David Kim',
      'Lisa Anderson', 'James Taylor', 'Maria Garcia', 'Robert Brown', 'Jennifer Davis',
      'Chris Martinez', 'Amanda White', 'Daniel Thompson', 'Jessica Lee', 'Matthew Walker'
    ]
    
    const entries: LeaderboardEntry[] = []
    const now = new Date()
    
    for (let i = 0; i < 50; i++) {
      const score = Math.floor(Math.random() * 1000) + 100 - (i * 15)
      const level = Math.floor(Math.random() * 6) + 1
      const daysAgo = Math.floor(Math.random() * 30)
      const timestamp = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000)
      
      entries.push({
        id: `player-${i}`,
        playerName: names[i % names.length],
        score: Math.max(10, score),
        level,
        timestamp
      })
    }
    
    return entries.sort((a, b) => b.score - a.score)
  }
  
  useEffect(() => {
    // Simulate loading data
    const loadData = async () => {
      setLoading(true)
      await new Promise(resolve => setTimeout(resolve, 1000))
      setLeaderboardData(generateMockData())
      setLoading(false)
    }
    
    loadData()
  }, [])
  
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return '🥇'
      case 2: return '🥈'
      case 3: return '🥉'
      default: return `#${rank}`
    }
  }
  
  const getRankColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-400'
    if (rank === 2) return 'text-gray-300'
    if (rank === 3) return 'text-orange-400'
    return 'text-gray-400'
  }
  
  const getLevelBadge = (level: number) => {
    const colors = ['bg-green-500', 'bg-blue-500', 'bg-purple-500', 'bg-orange-500', 'bg-red-500', 'bg-pink-500']
    return colors[level - 1] || 'bg-gray-500'
  }
  
  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    if (diffInHours < 48) return 'Yesterday'
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`
    return date.toLocaleDateString()
  }
  
  const filteredData = leaderboardData.filter(entry => {
    if (timeFilter === 'today') {
      const today = new Date()
      return entry.timestamp.toDateString() === today.toDateString()
    }
    if (timeFilter === 'week') {
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      return entry.timestamp > weekAgo
    }
    if (timeFilter === 'month') {
      const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      return entry.timestamp > monthAgo
    }
    return true
  })
  
  const displayData = activeTab === 'global' ? filteredData : 
                     activeTab === 'friends' ? filteredData.slice(0, 10) : 
                     filteredData.slice(0, 5)
  
  return (
    <div className="min-h-screen">
      <Header />
      
      <section className="py-12 px-4">
        <div className="container mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              🏆 Leaderboard
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Compete with players worldwide and climb the ranks to become the ultimate Flappy Chippy champion!
            </p>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-4xl mx-auto">
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-yellow-400 mb-1">1,247</div>
              <div className="text-gray-300 text-sm">Total Players</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-400 mb-1">892</div>
              <div className="text-gray-300 text-sm">Active Today</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-green-400 mb-1">1,847</div>
              <div className="text-gray-300 text-sm">High Score</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-400 mb-1">Level 6</div>
              <div className="text-gray-300 text-sm">Max Level</div>
            </Card>
          </div>
          
          {/* Tabs and Filters */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              {/* Tabs */}
              <div className="flex space-x-2 bg-white/10 rounded-lg p-1">
                {(['global', 'friends', 'personal'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-md font-medium transition-all duration-200 ${
                      activeTab === tab
                        ? 'bg-white/20 text-white'
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
              
              {/* Time Filter */}
              <div className="flex space-x-2">
                {(['today', 'week', 'month', 'all'] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setTimeFilter(filter)}
                    className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
                      timeFilter === filter
                        ? 'bg-blue-500 text-white'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    {filter.charAt(0).toUpperCase() + filter.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Leaderboard Table */}
          <div className="max-w-4xl mx-auto">
            <Card className="overflow-hidden">
              {loading ? (
                <div className="p-12 text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                  <p className="text-gray-300">Loading leaderboard...</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left p-4 text-gray-400 font-semibold">Rank</th>
                        <th className="text-left p-4 text-gray-400 font-semibold">Player</th>
                        <th className="text-left p-4 text-gray-400 font-semibold">Score</th>
                        <th className="text-left p-4 text-gray-400 font-semibold">Level</th>
                        <th className="text-left p-4 text-gray-400 font-semibold">Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {displayData.map((entry, index) => (
                        <tr 
                          key={entry.id} 
                          className={`border-b border-white/5 hover:bg-white/5 transition-colors duration-150 ${
                            index < 3 ? 'bg-gradient-to-r from-transparent via-white/5 to-transparent' : ''
                          }`}
                        >
                          <td className="p-4">
                            <span className={`font-bold text-lg ${getRankColor(index + 1)}`}>
                              {getRankIcon(index + 1)}
                            </span>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                {entry.playerName.charAt(0)}
                              </div>
                              <span className="text-white font-medium">{entry.playerName}</span>
                            </div>
                          </td>
                          <td className="p-4">
                            <span className="text-white font-bold text-lg">{entry.score}</span>
                          </td>
                          <td className="p-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold text-white ${getLevelBadge(entry.level)}`}>
                              L{entry.level}
                            </span>
                          </td>
                          <td className="p-4">
                            <span className="text-gray-400 text-sm">{formatTimeAgo(entry.timestamp)}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>
          </div>
          
          {/* Achievement Showcase */}
          <div className="mt-16 max-w-4xl mx-auto">
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-white mb-6 text-center">
                🎖️ Achievement Showcase
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: 'Speed Demon', icon: '⚡', description: 'Complete level in under 30s' },
                  { name: 'Perfect Run', icon: '💯', description: 'Score 100+ points' },
                  { name: 'Level Master', icon: '🎓', description: 'Complete all levels' },
                  { name: 'High Scorer', icon: '🏅', description: 'Reach top 10' }
                ].map((achievement, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl mb-2">{achievement.icon}</div>
                    <h3 className="text-white font-semibold text-sm mb-1">{achievement.name}</h3>
                    <p className="text-gray-400 text-xs">{achievement.description}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
          
          {/* CTA */}
          <div className="mt-12 text-center">
            <Button to="/game" variant="primary" size="lg">
              Play Now & Join the Leaderboard
            </Button>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}

export default Leaderboard