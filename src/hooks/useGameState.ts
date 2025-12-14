import { useState, useEffect } from 'react'
import { GameState } from '../types/game'

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>({
    isPlaying: false,
    isPaused: false,
    isGameOver: false,
    score: 0,
    level: 1,
    highScore: 0
  })
  
  useEffect(() => {
    // Load high score from localStorage
    const savedHighScore = localStorage.getItem('flappyChippyHighScore')
    if (savedHighScore) {
      setGameState(prev => ({ ...prev, highScore: parseInt(savedHighScore) }))
    }
  }, [])
  
  const updateScore = (newScore: number) => {
    setGameState(prev => {
      const newHighScore = Math.max(newScore, prev.highScore)
      if (newHighScore > prev.highScore) {
        localStorage.setItem('flappyChippyHighScore', newHighScore.toString())
      }
      return {
        ...prev,
        score: newScore,
        highScore: newHighScore
      }
    })
  }
  
  const startGame = () => {
    setGameState(prev => ({
      ...prev,
      isPlaying: true,
      isPaused: false,
      isGameOver: false,
      score: 0
    }))
  }
  
  const pauseGame = () => {
    setGameState(prev => ({ ...prev, isPaused: !prev.isPaused }))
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
  
  const resetGame = () => {
    setGameState(prev => ({
      ...prev,
      isPlaying: false,
      isPaused: false,
      isGameOver: false,
      score: 0
    }))
  }
  
  return {
    gameState,
    updateScore,
    startGame,
    pauseGame,
    endGame,
    resetGame
  }
}