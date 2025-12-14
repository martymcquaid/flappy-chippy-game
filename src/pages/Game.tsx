import React, { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Button from '../components/Button'
import { GameState, Player, Obstacle, Level } from '../types/game'

const Game: React.FC = () => {
  const navigate = useNavigate()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const requestRef = useRef<number>()
  const [gameState, setGameState] = useState<GameState>({
    isPlaying: false,
    isPaused: false,
    isGameOver: false,
    score: 0,
    level: 1,
    highScore: 0
  })
  
  const [player, setPlayer] = useState<Player>({
    x: 100,
    y: 250,
    velocity: 0,
    size: 20
  })
  
  const [obstacles, setObstacles] = useState<Obstacle[]>([])
  const [currentLevel, setCurrentLevel] = useState<Level>({
    id: 1,
    name: "Sky Adventure",
    description: "Navigate through the clouds",
    difficulty: 'easy',
    backgroundColor: '#87CEEB',
    obstacleSpeed: 2,
    gapHeight: 150,
    gapFrequency: 120,
    unlocked: true
  })
  
  const gravity = 0.5
  const jumpStrength = -10
  const canvasWidth = 800
  const canvasHeight = 500
  
  // Load high score from localStorage
  useEffect(() => {
    const savedHighScore = localStorage.getItem('flappyChippyHighScore')
    if (savedHighScore) {
      setGameState(prev => ({ ...prev, highScore: parseInt(savedHighScore) }))
    }
  }, [])
  
  // Handle jump
  const handleJump = useCallback(() => {
    if (!gameState.isPlaying && !gameState.isGameOver) {
      startGame()
    } else if (gameState.isPlaying && !gameState.isPaused) {
      setPlayer(prev => ({ ...prev, velocity: jumpStrength }))
    } else if (gameState.isGameOver) {
      resetGame()
    }
  }, [gameState.isPlaying, gameState.isPaused, gameState.isGameOver])
  
  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault()
        handleJump()
      }
      if (e.code === 'Escape' && gameState.isPlaying) {
        togglePause()
      }
    }
    
    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [handleJump, gameState.isPlaying])
  
  const startGame = () => {
    setGameState(prev => ({
      ...prev,
      isPlaying: true,
      isPaused: false,
      isGameOver: false,
      score: 0
    }))
    setPlayer({
      x: 100,
      y: 250,
      velocity: 0,
      size: 20
    })
    setObstacles([])
  }
  
  const togglePause = () => {
    setGameState(prev => ({ ...prev, isPaused: !prev.isPaused }))
  }
  
  const resetGame = () => {
    setGameState(prev => ({
      ...prev,
      isPlaying: false,
      isPaused: false,
      isGameOver: false,
      score: 0
    }))
    setPlayer({
      x: 100,
      y: 250,
      velocity: 0,
      size: 20
    })
    setObstacles([])
  }
  
  const endGame = () => {
    setGameState(prev => {
      const newHighScore = Math.max(prev.score, prev.highScore)
      localStorage.setItem('flappyChippyHighScore', newHighScore.toString())
      return {
        ...prev,
        isPlaying: false,
        isGameOver: true,
        highScore: newHighScore
      }
    })
  }
  
  // Game loop
  const gameLoop = useCallback(() => {
    if (!canvasRef.current || !gameState.isPlaying || gameState.isPaused) return
    
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    // Clear canvas
    ctx.fillStyle = currentLevel.backgroundColor
    ctx.fillRect(0, 0, canvasWidth, canvasHeight)
    
    // Update player
    setPlayer(prev => {
      const newY = prev.y + prev.velocity
      const newVelocity = prev.velocity + gravity
      
      // Check boundaries
      if (newY < 0 || newY > canvasHeight - prev.size) {
        endGame()
        return prev
      }
      
      return {
        ...prev,
        y: newY,
        velocity: newVelocity
      }
    })
    
    // Update obstacles
    setObstacles(prev => {
      let newObstacles = prev.map(obstacle => ({
        ...obstacle,
        x: obstacle.x - currentLevel.obstacleSpeed
      })).filter(obstacle => obstacle.x > -50)
      
      // Add new obstacles
      if (newObstacles.length === 0 || newObstacles[newObstacles.length - 1].x < canvasWidth - currentLevel.gapFrequency) {
        const gapY = Math.random() * (canvasHeight - currentLevel.gapHeight - 100) + 50
        newObstacles.push({
          x: canvasWidth,
          gapY,
          gapHeight: currentLevel.gapHeight,
          width: 50,
          passed: false
        })
      }
      
      // Check collisions and scoring
      newObstacles.forEach(obstacle => {
        // Check if player passed the obstacle
        if (!obstacle.passed && player.x > obstacle.x + obstacle.width) {
          obstacle.passed = true
          setGameState(prev => ({ ...prev, score: prev.score + 1 }))
        }
        
        // Check collision
        if (
          player.x < obstacle.x + obstacle.width &&
          player.x + player.size > obstacle.x &&
          (player.y < obstacle.gapY || player.y + player.size > obstacle.gapY + obstacle.gapHeight)
        ) {
          endGame()
        }
      })
      
      return newObstacles
    })
    
    // Draw player
    ctx.fillStyle = '#FFD700'
    ctx.beginPath()
    ctx.arc(player.x + player.size/2, player.y + player.size/2, player.size/2, 0, Math.PI * 2)
    ctx.fill()
    
    // Draw obstacles
    ctx.fillStyle = '#228B22'
    obstacles.forEach(obstacle => {
      // Top pipe
      ctx.fillRect(obstacle.x, 0, obstacle.width, obstacle.gapY)
      // Bottom pipe
      ctx.fillRect(obstacle.x, obstacle.gapY + obstacle.gapHeight, obstacle.width, canvasHeight - obstacle.gapY - obstacle.gapHeight)
    })
    
    // Draw score
    ctx.fillStyle = '#FFFFFF'
    ctx.font = 'bold 24px Arial'
    ctx.fillText(`Score: ${gameState.score}`, 20, 40)
    ctx.fillText(`Level: ${currentLevel.id}`, 20, 70)
    
    requestRef.current = requestAnimationFrame(gameLoop)
  }, [gameState.isPlaying, gameState.isPaused, gameState.score, player, obstacles, currentLevel])
  
  useEffect(() => {
    requestRef.current = requestAnimationFrame(gameLoop)
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current)
      }
    }
  }, [gameLoop])
  
  return (
    <div className="min-h-screen">
      <Header />
      
      <section className="py-8 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            {/* Game Header */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Flappy Chippy</h1>
                <p className="text-gray-300">Level {currentLevel.id}: {currentLevel.name}</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">Score: {gameState.score}</div>
                <div className="text-lg text-gray-300">High Score: {gameState.highScore}</div>
              </div>
            </div>
            
            {/* Game Canvas */}
            <div className="relative bg-black/20 rounded-xl p-4">
              <canvas
                ref={canvasRef}
                width={canvasWidth}
                height={canvasHeight}
                className="w-full rounded-lg cursor-pointer"
                onClick={handleJump}
              />
              
              {/* Game Over Overlay */}
              {gameState.isGameOver && (
                <div className="absolute inset-0 bg-black/70 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <h2 className="text-4xl font-bold text-white mb-4">Game Over!</h2>
                    <p className="text-2xl text-gray-300 mb-2">Final Score: {gameState.score}</p>
                    <p className="text-lg text-gray-400 mb-6">High Score: {gameState.highScore}</p>
                    <div className="space-x-4">
                      <Button onClick={resetGame} variant="primary">
                        Play Again
                      </Button>
                      <Button onClick={() => navigate('/')} variant="secondary">
                        Main Menu
                      </Button>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Start Screen Overlay */}
              {!gameState.isPlaying && !gameState.isGameOver && (
                <div className="absolute inset-0 bg-black/70 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <h2 className="text-4xl font-bold text-white mb-4">Ready to Fly?</h2>
                    <p className="text-lg text-gray-300 mb-6">Click or press SPACE to jump</p>
                    <Button onClick={startGame} variant="primary" size="lg">
                      Start Game
                    </Button>
                  </div>
                </div>
              )}
              
              {/* Pause Overlay */}
              {gameState.isPaused && (
                <div className="absolute inset-0 bg-black/70 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <h2 className="text-4xl font-bold text-white mb-6">Paused</h2>
                    <Button onClick={togglePause} variant="primary" size="lg">
                      Resume
                    </Button>
                  </div>
                </div>
              )}
            </div>
            
            {/* Game Controls */}
            <div className="mt-6 flex justify-center space-x-4">
              {gameState.isPlaying && (
                <Button onClick={togglePause} variant="secondary">
                  {gameState.isPaused ? 'Resume' : 'Pause'}
                </Button>
              )}
              <Button onClick={resetGame} variant="tertiary">
                Restart
              </Button>
              <Button onClick={() => navigate('/levels')} variant="tertiary">
                Change Level
              </Button>
            </div>
            
            {/* Instructions */}
            <div className="mt-8 text-center">
              <h3 className="text-xl font-semibold text-white mb-3">How to Play</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl mb-2">🖱️</div>
                  <p className="text-gray-300 text-sm">Click to make Chippy jump</p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl mb-2">⌨️</div>
                  <p className="text-gray-300 text-sm">Press SPACE to jump</p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl mb-2">⏸️</div>
                  <p className="text-gray-300 text-sm">Press ESC to pause</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}

export default Game