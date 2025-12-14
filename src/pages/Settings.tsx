import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Button from '../components/Button'
import Card from '../components/Card'
import { GameSettings } from '../types/game'

const Settings: React.FC = () => {
  const [settings, setSettings] = useState<GameSettings>({
    soundEnabled: true,
    musicEnabled: true,
    graphicsQuality: 'high',
    controls: 'both',
    autoSave: true
  })
  
  const [savedMessage, setSavedMessage] = useState(false)
  
  useEffect(() => {
    // Load settings from localStorage
    const savedSettings = localStorage.getItem('flappyChippySettings')
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings))
    }
  }, [])
  
  const handleSettingChange = (key: keyof GameSettings, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }))
  }
  
  const saveSettings = () => {
    localStorage.setItem('flappyChippySettings', JSON.stringify(settings))
    setSavedMessage(true)
    setTimeout(() => setSavedMessage(false), 3000)
  }
  
  const resetSettings = () => {
    const defaultSettings: GameSettings = {
      soundEnabled: true,
      musicEnabled: true,
      graphicsQuality: 'high',
      controls: 'both',
      autoSave: true
    }
    setSettings(defaultSettings)
    localStorage.setItem('flappyChippySettings', JSON.stringify(defaultSettings))
    setSavedMessage(true)
    setTimeout(() => setSavedMessage(false), 3000)
  }
  
  const clearAllData = () => {
    if (confirm('Are you sure you want to clear all game data? This cannot be undone!')) {
      localStorage.removeItem('flappyChippyHighScore')
      localStorage.removeItem('flappyChippyLevelScores')
      localStorage.removeItem('flappyChippyUnlockedLevels')
      localStorage.removeItem('flappyChippySettings')
      localStorage.removeItem('flappyChippyAchievements')
      
      // Reset to defaults
      resetSettings()
      alert('All game data has been cleared!')
    }
  }
  
  const exportData = () => {
    const gameData = {
      settings,
      highScore: localStorage.getItem('flappyChippyHighScore'),
      levelScores: localStorage.getItem('flappyChippyLevelScores'),
      unlockedLevels: localStorage.getItem('flappyChippyUnlockedLevels'),
      achievements: localStorage.getItem('flappyChippyAchievements')
    }
    
    const dataStr = JSON.stringify(gameData, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
    
    const exportFileDefaultName = 'flappy-chippy-save.json'
    
    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  }
  
  return (
    <div className="min-h-screen">
      <Header />
      
      <section className="py-12 px-4">
        <div className="container mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              ⚙️ Settings
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Customize your gaming experience with personalized settings and preferences.
            </p>
          </div>
          
          {/* Saved Message */}
          {savedMessage && (
            <div className="max-w-4xl mx-auto mb-6">
              <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-4 text-center">
                <p className="text-green-400 font-medium">✓ Settings saved successfully!</p>
              </div>
            </div>
          )}
          
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Audio Settings */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="mr-3">🔊</span>
                Audio Settings
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-semibold">Sound Effects</h3>
                    <p className="text-gray-400 text-sm">Enable jump, collision, and scoring sounds</p>
                  </div>
                  <button
                    onClick={() => handleSettingChange('soundEnabled', !settings.soundEnabled)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.soundEnabled ? 'bg-blue-600' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.soundEnabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-semibold">Background Music</h3>
                    <p className="text-gray-400 text-sm">Play ambient music during gameplay</p>
                  </div>
                  <button
                    onClick={() => handleSettingChange('musicEnabled', !settings.musicEnabled)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.musicEnabled ? 'bg-blue-600' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.musicEnabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </Card>
            
            {/* Graphics Settings */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="mr-3">🎨</span>
                Graphics Settings
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-white font-semibold mb-3">Graphics Quality</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {(['low', 'medium', 'high'] as const).map((quality) => (
                      <button
                        key={quality}
                        onClick={() => handleSettingChange('graphicsQuality', quality)}
                        className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                          settings.graphicsQuality === quality
                            ? 'border-blue-500 bg-blue-500/20 text-white'
                            : 'border-white/20 text-gray-300 hover:border-white/40'
                        }`}
                      >
                        <div className="font-semibold capitalize">{quality}</div>
                        <div className="text-xs mt-1">
                          {quality === 'low' && 'Basic visuals'}
                          {quality === 'medium' && 'Balanced'}
                          {quality === 'high' && 'Best quality'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
            
            {/* Control Settings */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="mr-3">🎮</span>
                Control Settings
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-white font-semibold mb-3">Control Method</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {(['click', 'space', 'both'] as const).map((control) => (
                      <button
                        key={control}
                        onClick={() => handleSettingChange('controls', control)}
                        className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                          settings.controls === control
                            ? 'border-blue-500 bg-blue-500/20 text-white'
                            : 'border-white/20 text-gray-300 hover:border-white/40'
                        }`}
                      >
                        <div className="font-semibold capitalize">
                          {control === 'click' && 'Click'}
                          {control === 'space' && 'Space Bar'}
                          {control === 'both' && 'Both'}
                        </div>
                        <div className="text-xs mt-1">
                          {control === 'click' && 'Mouse/Touch'}
                          {control === 'space' && 'Keyboard only'}
                          {control === 'both' && 'All methods'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
            
            {/* Data Management */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="mr-3">💾</span>
                Data Management
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-semibold">Auto-Save Progress</h3>
                    <p className="text-gray-400 text-sm">Automatically save game progress and scores</p>
                  </div>
                  <button
                    onClick={() => handleSettingChange('autoSave', !settings.autoSave)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.autoSave ? 'bg-blue-600' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.autoSave ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                
                <div className="pt-4 border-t border-white/10">
                  <h3 className="text-white font-semibold mb-3">Data Operations</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <Button onClick={exportData} variant="secondary" className="w-full">
                      📤 Export Save
                    </Button>
                    <Button onClick={resetSettings} variant="tertiary" className="w-full">
                      🔄 Reset Settings
                    </Button>
                    <Button onClick={clearAllData} variant="tertiary" className="w-full text-red-400">
                      🗑️ Clear All Data
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
            
            {/* About Section */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="mr-3">ℹ️</span>
                About
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <img 
                    src="https://cdn.chipify.dev/public/pwgLucM7vxtuhVycKj51GA/CINESIGNLOGO_20251214204722_f7c010efa090dcce.png"
                    alt="Flappy Chippy Logo"
                    className="h-12 w-12 rounded-lg"
                  />
                  <div>
                    <h3 className="text-white font-semibold">Flappy Chippy</h3>
                    <p className="text-gray-400 text-sm">Version 1.0.0</p>
                  </div>
                </div>
                
                <div className="text-gray-300 text-sm space-y-2">
                  <p>© 2024 Flappy Chippy. All rights reserved.</p>
                  <p>A modern take on the classic arcade game, featuring stunning visuals, challenging gameplay, and competitive leaderboards.</p>
                </div>
                
                <div className="flex space-x-4 pt-4">
                  <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">Privacy Policy</a>
                  <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">Terms of Service</a>
                  <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">Support</a>
                </div>
              </div>
            </Card>
          </div>
          
          {/* Action Buttons */}
          <div className="max-w-4xl mx-auto mt-8 flex justify-center space-x-4">
            <Button onClick={saveSettings} variant="primary" size="lg">
              Save Settings
            </Button>
            <Button to="/" variant="secondary" size="lg">
              Back to Game
            </Button>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}

export default Settings