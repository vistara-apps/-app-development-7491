import React, { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import ErrorMonitoring from './components/ErrorMonitoring'
import SessionReplay from './components/SessionReplay'
import Analytics from './components/Analytics'
import Hero from './components/Hero'

function App() {
  const [activeView, setActiveView] = useState('hero')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />
      case 'errors':
        return <ErrorMonitoring />
      case 'sessions':
        return <SessionReplay />
      case 'analytics':
        return <Analytics />
      default:
        return <Hero onGetStarted={() => setActiveView('dashboard')} />
    }
  }

  if (activeView === 'hero') {
    return (
      <div className="min-h-screen">
        <Header onNavClick={setActiveView} isHero={true} />
        {renderView()}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onNavClick={setActiveView} isHero={false} />
      <div className="flex">
        <Sidebar 
          activeView={activeView}
          onViewChange={setActiveView}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="p-4 sm:p-6 lg:p-8">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App