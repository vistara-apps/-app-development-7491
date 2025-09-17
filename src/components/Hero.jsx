import React from 'react'
import { 
  AlertTriangle, 
  Eye, 
  Zap, 
  TrendingUp,
  Smartphone,
  Monitor,
  BarChart3,
  Shield
} from 'lucide-react'

const Hero = ({ onGetStarted }) => {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="gradient-bg relative">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                Add are strings{' '}
                <span className="text-yellow-300">Now?</span>
              </h1>
              <p className="text-lg lg:text-xl mb-8 text-orange-100">
                Transform Website Errors into Revenue Opportunities. Real-time monitoring, 
                session replay, and automated conversion rescue workflows.
              </p>
              <button 
                onClick={onGetStarted}
                className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
              >
                Get Started Free
              </button>
            </div>

            <div className="relative">
              {/* Mobile Device Mockups */}
              <div className="flex justify-center space-x-4">
                <div className="bg-white rounded-3xl p-4 shadow-2xl transform rotate-6 hover:rotate-3 transition-transform">
                  <div className="w-48 h-96 bg-gray-100 rounded-2xl overflow-hidden">
                    <div className="bg-primary-600 h-20 flex items-center justify-center">
                      <span className="text-white font-semibold">RescueLens</span>
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-error-500 rounded-full"></div>
                        <div className="h-2 bg-gray-300 rounded flex-1"></div>
                      </div>
                      <div className="h-16 bg-gray-200 rounded"></div>
                      <div className="flex space-x-2">
                        <div className="h-8 w-8 bg-primary-200 rounded"></div>
                        <div className="h-8 flex-1 bg-gray-200 rounded"></div>
                      </div>
                      <div className="space-y-2">
                        <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                        <div className="h-2 bg-gray-300 rounded w-1/2"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-4 shadow-2xl transform -rotate-6 hover:rotate-0 transition-transform">
                  <div className="w-48 h-96 bg-gray-100 rounded-2xl overflow-hidden">
                    <div className="bg-success-600 h-20 flex items-center justify-center">
                      <BarChart3 className="h-6 w-6 text-white" />
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="h-24 bg-gradient-to-r from-primary-200 to-primary-300 rounded"></div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="h-12 bg-gray-200 rounded"></div>
                        <div className="h-12 bg-gray-200 rounded"></div>
                      </div>
                      <div className="space-y-2">
                        <div className="h-2 bg-gray-300 rounded"></div>
                        <div className="h-2 bg-gray-300 rounded w-2/3"></div>
                        <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute top-4 left-4 bg-white rounded-lg p-3 shadow-lg animate-bounce">
                <AlertTriangle className="h-6 w-6 text-error-500" />
              </div>
              <div className="absolute top-12 right-8 bg-white rounded-lg p-3 shadow-lg animate-pulse">
                <Eye className="h-6 w-6 text-primary-600" />
              </div>
              <div className="absolute bottom-8 left-8 bg-white rounded-lg p-3 shadow-lg animate-bounce delay-150">
                <TrendingUp className="h-6 w-6 text-success-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Everything you need to rescue conversions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Monitor, analyze, and automatically recover lost revenue with our comprehensive error monitoring platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-200 transition-colors">
                <AlertTriangle className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Real-time Monitoring</h3>
              <p className="text-gray-600">
                Instant alerts for critical errors and UX failures affecting your users
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-200 transition-colors">
                <Eye className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Session Replay</h3>
              <p className="text-gray-600">
                Visual context to understand and reproduce user issues quickly
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-200 transition-colors">
                <Zap className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Conversion Rescue</h3>
              <p className="text-gray-600">
                Automated interventions to recover users at risk of abandoning purchases
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-200 transition-colors">
                <TrendingUp className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Revenue Analytics</h3>
              <p className="text-gray-600">
                Quantify the business impact of technical issues on your bottom line
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to rescue your conversions?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Start monitoring your website errors and recovering lost revenue today. 
            Free trial, no credit card required.
          </p>
          <button 
            onClick={onGetStarted}
            className="bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-700 transition-colors"
          >
            Start Free Trial
          </button>
        </div>
      </section>
    </div>
  )
}

export default Hero