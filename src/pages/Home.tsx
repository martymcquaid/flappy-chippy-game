import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'
import Header from '../components/Header'
import Footer from '../components/Footer'

const Home: React.FC = () => {
  const features = [
    {
      title: "Multiple Levels",
      description: "Challenge yourself across different difficulty levels with unique obstacles and themes.",
      icon: "🎮"
    },
    {
      title: "Global Leaderboard",
      description: "Compete with players worldwide and climb the ranks to become the ultimate champion.",
      icon: "🏆"
    },
    {
      title: "Achievement System",
      description: "Unlock achievements and showcase your gaming prowess with special badges and rewards.",
      icon: "🎖️"
    },
    {
      title: "Cross-Platform Play",
      description: "Play seamlessly on desktop, tablet, or mobile devices with optimized controls.",
      icon: "📱"
    }
  ]
  
  const testimonials = [
    {
      name: "Alex Chen",
      username: "@alexgamer",
      content: "Absolutely addicted! The perfect blend of nostalgia and modern gaming. Can't stop playing!",
      rating: 5
    },
    {
      name: "Sarah Johnson",
      username: "@sarahplays",
      content: "The level design is brilliant. Each new level brings fresh challenges and keeps me engaged.",
      rating: 5
    },
    {
      name: "Mike Rodriguez",
      username: "@mikegaming",
      content: "Best flappy game I've ever played! Smooth controls and amazing graphics. Highly recommend!",
      rating: 5
    }
  ]
  
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Welcome to
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Flappy Chippy
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
              Experience the thrill of modern arcade gaming. Navigate through challenging obstacles, 
              compete for high scores, and become the ultimate Flappy Chippy champion!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button to="/game" size="lg" variant="primary">
                Play Now
              </Button>
              <Button to="/levels" size="lg" variant="secondary">
                View Levels
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Game Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} hover className="p-6 text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-300 text-sm">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="py-16 px-4 bg-black/20">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">50K+</div>
              <div className="text-gray-300">Active Players</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-400 mb-2">12</div>
              <div className="text-gray-300">Challenging Levels</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-pink-400 mb-2">4.8★</div>
              <div className="text-gray-300">User Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">24/7</div>
              <div className="text-gray-300">Online Gaming</div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            What Players Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{testimonial.name}</div>
                    <div className="text-gray-400 text-sm">{testimonial.username}</div>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-gray-300 italic">
                  "{testimonial.content}"
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Card className="max-w-2xl mx-auto p-8">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Take Flight?
            </h2>
            <p className="text-gray-300 mb-6">
              Join thousands of players and start your Flappy Chippy adventure today!
            </p>
            <Button to="/game" size="lg" variant="primary">
              Start Playing
            </Button>
          </Card>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}

export default Home