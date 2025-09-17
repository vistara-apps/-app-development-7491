import React, { useState } from 'react'
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack,
  Volume2,
  Maximize,
  Search,
  Filter,
  Calendar,
  User,
  Globe,
  Clock
} from 'lucide-react'

const SessionReplay = () => {
  const [selectedSession, setSelectedSession] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)

  const sessions = [
    {
      id: 1,
      userId: 'user_12345',
      duration: '2:34',
      timestamp: '2024-01-15 16:45:00',
      errorCount: 3,
      conversions: 0,
      device: 'Desktop',
      browser: 'Chrome 120.0',
      location: 'New York, US',
      pages: ['/home', '/products', '/checkout', '/payment'],
      status: 'error',
      errorTypes: ['JavaScript Error', 'Network Timeout'],
      thumbnail: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE4MCIgdmlld0JveD0iMCAwIDMyMCAxODAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTgwIiBmaWxsPSIjRjNGNEY2Ii8+CjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjI4MCIgaGVpZ2h0PSI0MCIgZmlsbD0iI0VGNDQ0NCIvPgo8cmVjdCB4PSIyMCIgeT0iODAiIHdpZHRoPSIxMjAiIGhlaWdodD0iNjAiIGZpbGw9IiNEMUQ1REIiLz4KPHJlY3QgeD0iMTYwIiB5PSI4MCIgd2lkdGg9IjE0MCIgaGVpZ2h0PSI2MCIgZmlsbD0iI0QxRDVEQiIvPgo8L3N2Zz4K'
    },
    {
      id: 2,
      userId: 'user_67890',
      duration: '4:12',
      timestamp: '2024-01-15 16:40:00',
      errorCount: 1,
      conversions: 1,
      device: 'Mobile',
      browser: 'Safari 17.2',
      location: 'London, UK',
      pages: ['/home', '/signup', '/verify', '/dashboard'],
      status: 'converted',
      errorTypes: ['Form Validation'],
      thumbnail: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE4MCIgdmlld0JveD0iMCAwIDMyMCAxODAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTgwIiBmaWxsPSIjRjNGNEY2Ii8+CjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjI4MCIgaGVpZ2h0PSI0MCIgZmlsbD0iI0Y5NzMxNiIvPgo8cmVjdCB4PSIyMCIgeT0iODAiIHdpZHRoPSIxMjAiIGhlaWdodD0iNjAiIGZpbGw9IiNEMUQ1REIiLz4KPHJlY3QgeD0iMTYwIiB5PSI4MCIgd2lkdGg9IjE0MCIgaGVpZ2h0PSI2MCIgZmlsbD0iIzEwQjk4MSIvPgo8L3N2Zz4K'
    },
    {
      id: 3,
      userId: 'user_11111',
      duration: '1:47',
      timestamp: '2024-01-15 16:35:00',
      errorCount: 0,
      conversions: 0,
      device: 'Tablet',
      browser: 'Firefox 121.0',
      location: 'Toronto, CA',
      pages: ['/home', '/about', '/contact'],
      status: 'normal',
      errorTypes: [],
      thumbnail: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE4MCIgdmlld0JveD0iMCAwIDMyMCAxODAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTgwIiBmaWxsPSIjRjNGNEY2Ii8+CjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjI4MCIgaGVpZ2h0PSI0MCIgZmlsbD0iIzM3OTlGNyIvPgo8cmVjdCB4PSIyMCIgeT0iODAiIHdpZHRoPSIyODAiIGhlaWdodD0iNjAiIGZpbGw9IiNEMUQ1REIiLz4KPC9zdmc+Cg=='
    },
    {
      id: 4,
      userId: 'user_22222',
      duration: '6:23',
      timestamp: '2024-01-15 16:30:00',
      errorCount: 5,
      conversions: 0,
      device: 'Desktop',
      browser: 'Edge 120.0',
      location: 'Sydney, AU',
      pages: ['/home', '/products', '/cart', '/checkout', '/payment', '/error'],
      status: 'abandoned',
      errorTypes: ['Payment Error', 'JavaScript Error', 'Network Error'],
      thumbnail: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE4MCIgdmlld0JveD0iMCAwIDMyMCAxODAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTgwIiBmaWxsPSIjRjNGNEY2Ii8+CjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjI4MCIgaGVpZ2h0PSI0MCIgZmlsbD0iI0RDMjYyNiIvPgo8cmVjdCB4PSIyMCIgeT0iODAiIHdpZHRoPSI4MCIgaGVpZ2h0PSI2MCIgZmlsbD0iI0VGNDQ0NCIvPgo8cmVjdCB4PSIxMjAiIHk9IjgwIiB3aWR0aD0iMTgwIiBoZWlnaHQ9IjYwIiBmaWxsPSIjRDFENURCIi8+Cjwvc3ZnPgo='
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'error': return 'bg-error-100 text-error-800'
      case 'converted': return 'bg-success-100 text-success-800'
      case 'abandoned': return 'bg-orange-100 text-orange-800'
      case 'normal': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'error': return '⚠️'
      case 'converted': return '✅'
      case 'abandoned': return '❌'
      case 'normal': return '✓'
      default: return '•'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Session Replay</h1>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="px-4 py-2 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
            <Calendar className="h-4 w-4" />
            <span>Last 24 hours</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by user ID, location, or error type..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option value="all">All Sessions</option>
              <option value="error">Error Sessions</option>
              <option value="converted">Converted</option>
              <option value="abandoned">Abandoned</option>
            </select>
            <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option value="all">All Devices</option>
              <option value="desktop">Desktop</option>
              <option value="mobile">Mobile</option>
              <option value="tablet">Tablet</option>
            </select>
          </div>
        </div>
      </div>

      {selectedSession ? (
        // Session Player View
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setSelectedSession(null)}
                  className="text-gray-600 hover:text-gray-900 font-medium"
                >
                  ← Back to Sessions
                </button>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Session: {selectedSession.userId}
                  </h2>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{selectedSession.duration}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{selectedSession.device}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Globe className="h-4 w-4" />
                      <span>{selectedSession.location}</span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(selectedSession.status)}`}>
                  {getStatusIcon(selectedSession.status)} {selectedSession.status}
                </span>
              </div>
            </div>
          </div>
          
          {/* Video Player */}
          <div className="relative bg-gray-900 aspect-video">
            <img 
              src={selectedSession.thumbnail}
              alt="Session replay"
              className="w-full h-full object-cover"
            />
            
            {/* Overlay Controls */}
            <div className="absolute inset-0 flex items-center justify-center">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-white hover:bg-opacity-30 transition-colors"
              >
                {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 ml-1" />}
              </button>
            </div>
            
            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
              <div className="flex items-center space-x-4 text-white">
                <button><SkipBack className="h-5 w-5" /></button>
                <button onClick={() => setIsPlaying(!isPlaying)}>
                  {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                </button>
                <button><SkipForward className="h-5 w-5" /></button>
                <div className="flex-1">
                  <div className="bg-white bg-opacity-30 rounded-full h-1">
                    <div 
                      className="bg-primary-500 h-1 rounded-full transition-all"
                      style={{ width: `${(currentTime / 154) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <span className="text-sm">2:34</span>
                <button><Volume2 className="h-5 w-5" /></button>
                <button><Maximize className="h-5 w-5" /></button>
              </div>
            </div>
          </div>
          
          {/* Session Info */}
          <div className="p-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Error Summary</h3>
                <div className="space-y-2">
                  {selectedSession.errorTypes.map((error, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm">
                      <div className="w-2 h-2 bg-error-500 rounded-full"></div>
                      <span className="text-gray-600">{error}</span>
                    </div>
                  ))}
                  {selectedSession.errorTypes.length === 0 && (
                    <span className="text-gray-500 text-sm">No errors detected</span>
                  )}
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Page Flow</h3>
                <div className="space-y-2">
                  {selectedSession.pages.map((page, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm">
                      <span className="w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-xs font-medium">
                        {index + 1}
                      </span>
                      <span className="text-gray-600 font-mono">{page}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Session Metrics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration</span>
                    <span className="font-medium">{selectedSession.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Errors</span>
                    <span className="font-medium">{selectedSession.errorCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Conversions</span>
                    <span className="font-medium">{selectedSession.conversions}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Browser</span>
                    <span className="font-medium text-sm">{selectedSession.browser}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        // Session List View
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {sessions.map((session) => (
            <div 
              key={session.id}
              onClick={() => setSelectedSession(session)}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-gray-400" />
                  <span className="font-mono text-sm text-gray-600">{session.userId}</span>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(session.status)}`}>
                  {getStatusIcon(session.status)} {session.status}
                </span>
              </div>
              
              <div className="mb-4">
                <img 
                  src={session.thumbnail}
                  alt="Session preview"
                  className="w-full h-32 object-cover rounded-lg bg-gray-100"
                />
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration</span>
                  <span className="font-medium">{session.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Errors</span>
                  <span className={`font-medium ${session.errorCount > 0 ? 'text-error-600' : 'text-gray-900'}`}>
                    {session.errorCount}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Device</span>
                  <span className="font-medium">{session.device}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Location</span>
                  <span className="font-medium">{session.location}</span>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{session.timestamp}</span>
                  <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                    Watch Replay →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SessionReplay