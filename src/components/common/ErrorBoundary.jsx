import { Component } from 'react'
import { Link } from 'react-router-dom'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null, errorInfo: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo)
    this.setState({ errorInfo })
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null })
  }

  render() {
    if (!this.state.hasError) return this.props.children

    const { error } = this.state
    const isDev = import.meta.env?.DEV

    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
        <div className="max-w-lg w-full text-center">
          {/* Icon */}
          <div className="text-7xl mb-6">⚠️</div>

          <h1 className="text-3xl font-playfair font-bold text-white mb-3">
            Something went wrong
          </h1>

          <p className="text-gray-400 mb-6 leading-relaxed">
            An unexpected error occurred in the application.
            {!isDev && ' Our team has been notified. Please try again.'}
          </p>

          {/* Dev-only error detail */}
          {isDev && error && (
            <div className="mb-6 p-4 bg-red-900/30 border border-red-700 rounded-xl text-left overflow-auto max-h-40">
              <p className="text-red-400 text-xs font-mono break-words">{error.toString()}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={this.handleReset}
              className="px-6 py-3 bg-gradient-luxury text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
            >
              Try Again
            </button>
            <button
              onClick={() => { this.handleReset(); window.location.href = '/' }}
              className="px-6 py-3 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all"
            >
              Go to Home
            </button>
          </div>
        </div>
      </div>
    )
  }
}
