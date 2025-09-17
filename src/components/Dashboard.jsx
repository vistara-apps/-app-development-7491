import React from 'react'
import { 
  AlertTriangle, 
  Users, 
  TrendingUp, 
  DollarSign,
  Eye,
  Play,
  ArrowUp,
  ArrowDown
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

const Dashboard = () => {
  const errorData = [
    { time: '00:00', errors: 12, rescued: 8 },
    { time: '04:00', errors: 8, rescued: 6 },
    { time: '08:00', errors: 24, rescued: 18 },
    { time: '12:00', errors: 32, rescued: 22 },
    { time: '16:00', errors: 28, rescued: 20 },
    { time: '20:00', errors: 16, rescued: 12 },
  ]

  const recentErrors = [
    {
      id: 1,
      type: 'JavaScript Error',
      message: 'Cannot read property of undefined',
      url: '/checkout',
      users: 12,
      timestamp: '2 minutes ago',
      severity: 'high'
    },
    {
      id: 2,
      type: 'Network Error',
      message: '502 Bad Gateway',
      url: '/api/payment',
      users: 8,
      timestamp: '5 minutes ago',
      severity: 'critical'
    },
    {
      id: 3,
      type: 'Form Validation',
      message: 'Email validation failed',
      url: '/signup',
      users: 4,
      timestamp: '12 minutes ago',
      severity: 'medium'
    }
  ]

  const StatCard = ({ title, value, change, changeType, icon: Icon, color }) => (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
          <div className="flex items-center mt-2">
            {changeType === 'up' ? (
              <ArrowUp className="h-4 w-4 text-success-500" />
            ) : (
              <ArrowDown className="h-4 w-4 text-error-500" />
            )}
            <span className={`text-sm ml-1 ${
              changeType === 'up' ? 'text-success-600' : 'text-error-600'
            }`}>
              {change}
            </span>
          </div>
        </div>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="px-4 py-2 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Last 24 hours
          </button>
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
            View SDK Setup
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Errors"
          value="156"
          change="+12%"
          changeType="up"
          icon={AlertTriangle}
          color="bg-error-500"
        />
        <StatCard
          title="Affected Users"
          value="89"
          change="-8%"
          changeType="down"
          icon={Users}
          color="bg-primary-600"
        />
        <StatCard
          title="Conversion Rescued"
          value="$2,840"
          change="+24%"
          changeType="up"
          icon={DollarSign}
          color="bg-success-500"
        />
        <StatCard
          title="Session Replays"
          value="342"
          change="+16%"
          changeType="up"
          icon={Play}
          color="bg-blue-500"
        />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Error Trends & Rescues</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={errorData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="errors" stroke="#ef4444" strokeWidth={2} />
              <Line type="monotone" dataKey="rescued" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Error Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={errorData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="errors" fill="#f97316" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Errors */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Recent Critical Errors</h3>
            <button className="text-primary-600 hover:text-primary-700 font-medium">
              View All
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-medium text-gray-600">Error Type</th>
                <th className="text-left p-4 font-medium text-gray-600">Message</th>
                <th className="text-left p-4 font-medium text-gray-600">URL</th>
                <th className="text-left p-4 font-medium text-gray-600">Users</th>
                <th className="text-left p-4 font-medium text-gray-600">Time</th>
                <th className="text-left p-4 font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentErrors.map((error) => (
                <tr key={error.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${
                        error.severity === 'critical' ? 'bg-error-500' :
                        error.severity === 'high' ? 'bg-orange-500' : 'bg-yellow-500'
                      }`}></div>
                      <span className="font-medium text-gray-900">{error.type}</span>
                    </div>
                  </td>
                  <td className="p-4 text-gray-600 max-w-xs truncate">{error.message}</td>
                  <td className="p-4 text-gray-600 font-mono text-sm">{error.url}</td>
                  <td className="p-4 text-gray-900 font-medium">{error.users}</td>
                  <td className="p-4 text-gray-600">{error.timestamp}</td>
                  <td className="p-4">
                    <div className="flex space-x-2">
                      <button className="p-1 text-gray-400 hover:text-gray-600">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-gray-600">
                        <Play className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard