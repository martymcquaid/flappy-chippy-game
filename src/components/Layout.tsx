import React from 'react'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900">
      <div className="fixed inset-0 bg-black/20"></div>
      <div className="relative z-10">
        <main className="pt-16">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout