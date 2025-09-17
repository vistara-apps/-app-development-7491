import React, { useState } from 'react'
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Users,
  ShoppingCart,
  AlertTriangle,
  Calendar,
  Download,
  Filter
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Area, AreaChart } from 'recharts'

const Analytics = () => {
  const [dateRange, setDateRange] = useState('7d')
  const [selectedMetric, setSelectedMetric] = useState('revenue')

  const revenueData = [
    { date: '2024-01-09', revenue: 12400, errors: 23, rescued: 2840 },
    { date: '2024-01-10', revenue: 13200, errors: 18, rescued: 3120 },
    { date: '2024-01-11', revenue: 11800, errors: 31, rescued: 2650 },
    { date: '2024-01-12', revenue: 14600, errors: 15, rescued: 3580 },
    { date: '2024-01-13', revenue: 13900, errors: 28, rescued: 3240 },
    { date: '2024-01-14', revenue: 15200, errors: 12, rescued: 4100 },
    { date: '2024-01-15', revenue: 16800, errors: 19, rescued: 4560 }
  ]

  const conversionFunnelData = [
    { step: 'Landing', users: 10000, dropoff: 0 },
    { step: 'Product View', users: 7500, dropoff: 2500 },
    { step: 'Add to Cart', users: 3200, dropoff: 4300 },
    { step: 'Checkout', users: 1800, dropoff: 1400 },
    { step: 'Payment', users: 1200, dropoff: 600 },
    { step: 'Confirmation', users: 980, dropoff: 220 }
  ]

  const errorImpactData = [
    { category: 'Payment Errors', impact: 15600, count: 34 },
    { category: 'JavaScript Errors', impact: 8900, count: 67 },
    { category: 'Network Timeouts', impact: 5400, count: 23 },
    { category: 'Form Validation', impact: 3200, count: 45 },
    { category: 'API Errors', impact: 2800, count: 18 }
  ]

  const rescueData = [
    { name: 'Discount Popup', value: 35, revenue: 12400 },
    { name: 'Live Chat', value: 28, revenue: 9800 },
    { name: 'Email Follow-up', value: 22, revenue: 7600 },
    { name: 'Exit Intent', value: 15, revenue: 5200 }
  ]

  const COLORS = ['#f97316', '#3b82f6', '#10b981', '#f59e0b']

  const StatCard = ({ title, value, change, changeType, icon: Icon, color, subtitle }) => (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
          <div className="flex items-center mt-2">
            {changeType === 'up' ? (
              <TrendingUp className="h-4 w-4 text-success-500" />
            ) : (
              <TrendingDown className="h-4 w-4 text-error-500" />
            )}
            <span className={`text-sm ml-1 ${
              changeType === 'up' ? 'text-success-600' : 'text-error-600'
            }`}>
              {change} vs last period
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
        <h1 className="text-3xl font-bold text-gray-900">Revenue Impact Analytics</h1>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <select 
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="24h">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Revenue Impact"
          value="$24,860"
          change="+18%"
          changeType="up"
          icon={DollarSign}
          color="bg-success-500"
          subtitle="Lost to errors"
        />
        <StatCard
          title="Revenue Rescued"
          value="$12,440"
          change="+32%"
          changeType="up"
          icon={TrendingUp}
          color="bg-primary-600"
          subtitle="50% of potential losses"
        />
        <StatCard
          title="Affected Users"
          value="1,247"
          change="-12%"
          changeType="down"
          icon={Users}
          color="bg-blue-500"
          subtitle="Encountered errors"
        />
        <StatCard
          title="Conversion Rate"
          value="3.2%"
          change="+0.8%"
          changeType="up"
          icon={ShoppingCart}
          color="bg-purple-500"
          subtitle="With rescue workflows"
        />
      </div>

      {/* Revenue Trend Chart */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Revenue Impact Over Time</h3>
          <div className="flex space-x-2">
            <button 
              onClick={() => setSelectedMetric('revenue')}
              className={`px-3 py-1 text-sm rounded-lg ${
                selectedMetric === 'revenue' 
                  ? 'bg-primary-100 text-primary-700' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Revenue Lost
            </button>
            <button 
              onClick={() => setSelectedMetric('rescued')}
              className={`px-3 py-1 text-sm rounded-lg ${
                selectedMetric === 'rescued' 
                  ? 'bg-primary-100 text-primary-700' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Revenue Rescued
            </button>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="date" 
              tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            />
            <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
            <Tooltip 
              formatter={(value, name) => [`$${value.toLocaleString()}`, name === 'revenue' ? 'Lost Revenue' : 'Rescued Revenue']}
              labelFormatter={(value) => new Date(value).toLocaleDateString()}
            />
            <Area 
              type="monotone" 
              dataKey={selectedMetric} 
              stroke={selectedMetric === 'revenue' ? '#ef4444' : '#10b981'}
              fill={selectedMetric === 'revenue' ? '#ef4444' : '#10b981'}
              fillOpacity={0.1}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Conversion Funnel */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Conversion Funnel Analysis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={conversionFunnelData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`} />
              <YAxis type="category" dataKey="step" width={80} />
              <Tooltip formatter={(value) => [`${value.toLocaleString()} users`, 'Users']} />
              <Bar dataKey="users" fill="#f97316" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Error Impact */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Error Impact by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={errorImpactData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" angle={-45} textAnchor="end" height={80} />
              <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue Impact']} />
              <Bar dataKey="impact" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Rescue Method Effectiveness */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Rescue Method Effectiveness</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={rescueData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {rescueData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value}%`, 'Conversion Rate']} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* User Behavior Insights */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">User Behavior Insights</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">Average Session Duration</div>
                <div className="text-sm text-gray-600">Users who encountered errors</div>
              </div>
              <div className="text-2xl font-bold text-primary-600">4:32</div>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">Pages per Session</div>
                <div className="text-sm text-gray-600">Before abandonment</div>
              </div>
              <div className="text-2xl font-bold text-orange-600">2.8</div>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">Bounce Rate</div>
                <div className="text-sm text-gray-600">Error-affected sessions</div>
              </div>
              <div className="text-2xl font-bold text-error-600">68%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Insights Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Revenue Impact by Page</h3>
            <button className="text-primary-600 hover:text-primary-700 font-medium">
              View Full Report
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 font-medium text-gray-600">Page</th>
                <th className="text-left p-4 font-medium text-gray-600">Errors</th>
                <th className="text-left p-4 font-medium text-gray-600">Users Affected</th>
                <th className="text-left p-4 font-medium text-gray-600">Revenue Lost</th>
                <th className="text-left p-4 font-medium text-gray-600">Rescued</th>
                <th className="text-left p-4 font-medium text-gray-600">Rescue Rate</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-4 font-mono text-sm">/checkout/payment</td>
                <td className="p-4 text-error-600 font-medium">47</td>
                <td className="p-4">234</td>
                <td className="p-4 font-medium">$8,940</td>
                <td className="p-4 font-medium text-success-600">$4,580</td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div className="bg-success-500 h-2 rounded-full" style={{ width: '51%' }}></div>
                    </div>
                    <span className="text-sm text-gray-600">51%</span>
                  </div>
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-4 font-mono text-sm">/signup</td>
                <td className="p-4 text-orange-600 font-medium">23</td>
                <td className="p-4">128</td>
                <td className="p-4 font-medium">$3,240</td>
                <td className="p-4 font-medium text-success-600">$1,890</td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div className="bg-success-500 h-2 rounded-full" style={{ width: '58%' }}></div>
                    </div>
                    <span className="text-sm text-gray-600">58%</span>
                  </div>
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-4 font-mono text-sm">/dashboard</td>
                <td className="p-4 text-yellow-600 font-medium">15</td>
                <td className="p-4">89</td>
                <td className="p-4 font-medium">$1,680</td>
                <td className="p-4 font-medium text-success-600">$890</td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div className="bg-success-500 h-2 rounded-full" style={{ width: '53%' }}></div>
                    </div>
                    <span className="text-sm text-gray-600">53%</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Analytics