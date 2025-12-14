import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Button from '../components/Button'
import Card from '../components/Card'
import { Level } from '../types/game'

const Levels: React.FC = () => {
  const [levels, setLevels] = useState<Level[]>([
    {
      id: 1,
      name: "Sky Adventure",
      description: "Navigate through peaceful clouds and gentle winds. Perfect for beginners!",
      difficulty: 'easy',
      backgroundColor: '#87CEEB',
      obstacleSpeed: 2,
      gapHeight: 150,
      gapFrequency: 120,
      unlocked: true
    },
    {
      id: 2,
      name: "Storm Challenge",
      description: "Brave the turbulent storms with faster obstacles and tighter gaps.",
      difficulty: 'medium',
      backgroundColor: '#4A5568',
      obstacleSpeed: 3,
      gapHeight: 120,
      gapFrequency: 100,
      unlocked: false
    },
    {
      id: 3,
      name: "Night Flight",
      description: "Navigate through the darkness with limited visibility and increased speed.",
      difficulty: 'medium',
      backgroundColor: '#1A202C',
      obstacleSpeed: 3.5,
      gapHeight: 110,
      gapFrequency: 90,
      unlocked: false
    },
    {
      id: 4,
      name: "Desert Winds",
      description: "Survive the harsh desert environment with unpredictable wind patterns.",
      difficulty: 'hard',
      backgroundColor: '#ED8936',
      obstacleSpeed: 4,
      gapHeight: 100,
      gapFrequency: 80,
      unlocked: false
    },
    {
      id: 5,
      name: "Arctic Freeze",
      description: "Face the freezing arctic conditions with icy obstacles and reduced control.",
      difficulty: 'hard',
      backgroundColor: '#63B3ED',
      obstacleSpeed: 4.5,
      gapHeight: 90,
      gapFrequency: 70,
      unlocked: false
    },
    {
      id: 6,
      name: "Volcano Escape",
      description: "Escape the erupting volcano with fire obstacles and extreme speed.",
      difficulty: 'hard',
      backgroundColor: '#E53E3E',
      obstacleSpeed: 5,
      gapHeight: 85,
      gapFrequency: 60,
      unlocked: false
    }
  ])
  
  const [highScores, setHighScores] = useState<{ [key: number]: number }>({})
  
  useEffect(() => {
    // Load high scores from localStorage
    const savedScores = localStorage.getItem('flappyChippyLevelScores')
    if (savedScores) {
      setHighScores(JSON.parse(savedScores))
    }
    
    // Load unlocked levels
    const savedUnlocked = localStorage.getItem('flappyChippyUnlockedLevels')
    if (savedUnlocked) {
      const unlockedLevels = JSON.parse(savedUnlocked)
      setLevels(prev => prev.map(level => ({
        ...level,
        unlocked: unlockedLevels.includes(level.id)
      })))
    }
  }, [])
  
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400'
      case 'medium': return 'text-yellow-400'
      case 'hard': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }
  
  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      case 'hard': return 'bg-red-500/20 text-red-400 border-red-500/30'
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
  }
  
  const getLevelPreview = (backgroundColor: string) => {
    return {
      background: `linear-gradient(135deg, ${backgroundColor} 0%, ${backgroundColor}88 100%)`
    }
  }
  
  return (
    <div className="min-h-screen">
      <Header />
      
      <section className="py-12 px-4">
        <div className="container mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Choose Your Challenge
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Select from a variety of levels, each with unique challenges and environments. 
              Complete levels to unlock new adventures!
            </p>
          </div>
          
          {/* Level Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-4xl mx-auto">
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-400 mb-1">
                {levels.filter(l => l.unlocked).length}
              </div>
              <div className="text-gray-300 text-sm">Levels Unlocked</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-green-400 mb-1">
                {levels.filter(l => l.difficulty === 'easy' && l.unlocked).length}
              </div>
              <div className="text-gray-300 text-sm">Easy Levels</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-yellow-400 mb-1">
                {levels.filter(l => l.difficulty === 'medium' && l.unlocked).length}
              </div>
              <div className="text-gray-300 text-sm">Medium Levels</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-red-400 mb-1">
                {levels.filter(l => l.difficulty === 'hard' && l.unlocked).length}
              </div>
              <div className="text-gray-300 text-sm">Hard Levels</div>
            </Card>
          </div>
          
          {/* Levels Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {levels.map((level) => (
              <Card 
                key={level.id} 
                className={`overflow-hidden ${!level.unlocked ? 'opacity-60' : ''} hover:shadow-2xl transition-all duration-300`}
              >
                {/* Level Preview */}
                <div 
                  className="h-32 relative"
                  style={getLevelPreview(level.backgroundColor)}
                >
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute top-4 left-4">
                    <div className="text-white font-bold text-lg">Level {level.id}</div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${getDifficultyBadge(level.difficulty)}`}>
                      {level.difficulty.toUpperCase()}
                    </span>
                  </div>
                  {highScores[level.id] && (
                    <div className="absolute bottom-4 left-4">
                      <div className="text-white text-sm">
                        Best: {highScores[level.id]}
                      </div>
                    </div>
                  )}
                  {!level.unlocked && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-white text-4xl">🔒</div>
                    </div>
                  )}
                </div>
                
                {/* Level Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {level.name}
                  </h3>
                  <p className="text-gray-300 text-sm mb-4">
                    {level.description}
                  </p>
                  
                  {/* Level Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div>
                      <span className="text-gray-400">Speed:</span>
                      <span className="text-white ml-2">{level.obstacleSpeed}x</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Gap Size:</span>
                      <span className="text-white ml-2">{level.gapHeight}px</span>
                    </div>
                  </div>
                  
                  {/* Action Button */}
                  {level.unlocked ? (
                    <Button 
                      to={`/game?level=${level.id}`}
                      className="w-full"
                      variant="primary"
                    >
                      Play Level
                    </Button>
                  ) : (
                    <Button 
                      className="w-full"
                      variant="tertiary"
                      disabled
                    >
                      Complete Previous Level
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
          
          {/* Tips Section */}
          <div className="mt-16 max-w-4xl mx-auto">
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-white mb-6 text-center">
                Pro Tips for Success
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <div className="text-2xl">💡</div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Master the Basics</h3>
                    <p className="text-gray-300 text-sm">
                      Start with easy levels to perfect your timing and control before tackling harder challenges.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="text-2xl">🎯</div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Stay Focused</h3>
                    <p className="text-gray-300 text-sm">
                      Each level requires different strategies. Adapt your playstyle to match the environment.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="text-2xl">⚡</div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Quick Reflexes</h3>
                    <p className="text-gray-300 text-sm">
                      Hard levels demand quick reactions. Practice your timing to navigate through tight spaces.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="text-2xl">🏆</div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Beat Your Best</h3>
                    <p className="text-gray-300 text-sm">
                      Challenge yourself to beat your high scores on each level to unlock achievements.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
          
          {/* CTA */}
          <div className="mt-12 text-center">
            <Button to="/game" variant="primary" size="lg">
              Quick Play
            </Button>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}

export default Levels