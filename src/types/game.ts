export interface GameState {
  isPlaying: boolean
  isPaused: boolean
  isGameOver: boolean
  score: number
  level: number
  highScore: number
}

export interface Player {
  x: number
  y: number
  velocity: number
  size: number
}

export interface Obstacle {
  x: number
  gapY: number
  gapHeight: number
  width: number
  passed: boolean
}

export interface Level {
  id: number
  name: string
  description: string
  difficulty: 'easy' | 'medium' | 'hard'
  backgroundColor: string
  obstacleSpeed: number
  gapHeight: number
  obstacleFrequency: number
  unlocked: boolean
}

export interface LeaderboardEntry {
  id: string
  playerName: string
  score: number
  level: number
  timestamp: Date
}

export interface GameSettings {
  soundEnabled: boolean
  musicEnabled: boolean
  graphicsQuality: 'low' | 'medium' | 'high'
  controls: 'click' | 'space' | 'both'
  autoSave: boolean
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  unlocked: boolean
  unlockedAt?: Date
}