import React, { useState } from 'react'
import { 
  AlertTriangle, 
  Eye, 
  Play, 
  Filter,
  Search,
  Calendar,
  ExternalLink,
  Users,
  Clock
} from 'lucide-react'

const ErrorMonitoring = () => {
  const [selectedError, setSelectedError] = useState(null)
  const [filterSeverity, setFilterSeverity] = useState('all')

  const errors = [
    {
      id: 1,
      type: 'JavaScript Error',
      message: 'Cannot read property \'addEventListener\' of null',
      url: '/checkout/payment',
      severity: 'critical',
      count: 47,
      users: 23,
      firstSeen: '2024-01-15 14:30:00',
      lastSeen: '2024-01-15 16:45:00',
      status: 'active',
      rescue: {
        triggered: 18,
        converted: 12,
        revenue: 2840
      },
      stack: `TypeError: Cannot read property 'addEventListener' of null
    at initPaymentForm (payment.js:45:12)
    at HTMLDocument.<anonymous> (payment.js:112:5)
    at fire (jquery.min.js:3062:50)
    at Object.fireWith [as resolveWith] (jquery.min.js:3174:7)`
    },
    {
      id: 2,
      type: 'Network Error',
      message: '502 Bad Gateway - Payment API timeout',
      url: '/api/v1/payments/process',
      severity: 'critical',
      count: 34,
      users: 28,
      firstSeen: '2024-01-15 15:00:00',
      lastSeen: '2024-01-15 16:50:00',
      status: 'active',
      rescue: {
        triggered: 22,
        converted: 8,
        revenue: 1560
      }
    },
    {
      id: 3,
      type: 'Form Validation',
      message: 'Email format validation failed on submit',
      url: '/signup',
      severity: 'high',
      count: 12,
      users: 8,
      firstSeen: '2024-01-15 16:20:00',
      lastSeen: '2024-01-15 16:40:00',
      status: 'resolved',
      rescue: {
        triggered: 6,
        converted: 4,
        revenue: 120
      }
    },
    {
      id: 4,
      type: 'CORS Error',
      message: 'Access blocked by CORS policy',
      url: '/dashboard/analytics',
      severity: 'medium',
      count: 8,
      users: 5,
      firstSeen: '2024-01-15 16:35:00',
      lastSeen: '2024-01-15 16:45:00',
      status: 'investigating',
      rescue: {
        triggered: 0,
        converted: 0,
        revenue: 0
      }
    }
  ]

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-error-500'
      case 'high': return 'bg-orange-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-error-100 text-error-800'
      case 'resolved': return 'bg-success-100 text-success-800'
      case 'investigating': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredErrors = filterSeverity === 'all' 
    ? errors 
    : errors.filter(error => error.severity === filterSeverity)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Error Monitoring</h1>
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
                placeholder="Search errors by message, URL, or type..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select 
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Severities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Error List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-medium text-gray-600">Error</th>
                <th className="text-left p-4 font-medium text-gray-600">Severity</th>
                <th className="text-left p-4 font-medium text-gray-600">Count</th>
                <th className="text-left p-4 font-medium text-gray-600">Users</th>
                <th className="text-left p-4 font-medium text-gray-600">Rescued</th>
                <th className="text-left p-4 font-medium text-gray-600">Status</th>
                <th className="text-left p-4 font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredErrors.map((error) => (
                <tr 
                  key={error.id} 
                  className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                  onClick={() => setSelectedError(error)}
                >
                  <td className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className={`w-3 h-3 rounded-full mt-1 ${getSeverityColor(error.severity)}`}></div>
                      <div>
                        <div className="font-medium text-gray-900">{error.type}</div>
                        <div className="text-sm text-gray-600 max-w-md truncate">{error.message}</div>
                        <div className="text-xs text-gray-500 font-mono">{error.url}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getSeverityColor(error.severity)} text-white`}>
                      {error.severity}
                    </span>
                  </td>
                  <td className="p-4 font-medium text-gray-900">{error.count}</td>
                  <td className="p-4 text-gray-600">{error.users}</td>
                  <td className="p-4">
                    <div className="text-sm">
                      <div className="text-gray-900 font-medium">${error.rescue.revenue.toLocaleString()}</div>
                      <div className="text-gray-500">{error.rescue.converted}/{error.rescue.triggered} converted</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(error.status)}`}>
                      {error.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex space-x-2">
                      <button className="p-1 text-gray-400 hover:text-gray-600" title="View Details">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-gray-600" title="Session Replay">
                        <Play className="h-4 w-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-gray-600" title="Open URL">
                        <ExternalLink className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Error Detail Modal */}
      {selectedError && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full ${getSeverityColor(selectedError.severity)}`}></div>
                  <h2 className="text-xl font-semibold text-gray-900">{selectedError.type}</h2>
                </div>
                <button 
                  onClick={() => setSelectedError(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Error Message</h3>
                  <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">{selectedError.message}</p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">URL</h3>
                  <p className="text-gray-600 bg-gray-50 p-3 rounded-lg font-mono text-sm">{selectedError.url}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{selectedError.count}</div>
                  <div className="text-sm text-gray-600">Total Errors</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{selectedError.users}</div>
                  <div className="text-sm text-gray-600">Affected Users</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-primary-600">{selectedError.rescue.converted}</div>
                  <div className="text-sm text-gray-600">Rescued</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-success-600">${selectedError.rescue.revenue}</div>
                  <div className="text-sm text-gray-600">Revenue</div>
                </div>
              </div>

              {selectedError.stack && (
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Stack Trace</h3>
                  <pre className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg overflow-x-auto">
                    {selectedError.stack}
                  </pre>
                </div>
              )}

              <div className="flex space-x-3">
                <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                  View Session Replays
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  Create Jira Ticket
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  Mark as Resolved
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ErrorMonitoring