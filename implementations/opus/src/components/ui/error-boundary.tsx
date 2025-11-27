'use client'

import { Component, type ReactNode } from 'react'
import { AlertTriangle } from 'lucide-react'
import { Button } from './button'
import { Card, CardContent, CardHeader, CardTitle } from './card'

interface ErrorBoundaryProps {
  children: ReactNode
  fallback?: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div
          className="flex min-h-[400px] items-center justify-center p-6"
          data-testid="error-boundary"
        >
          <Card className="max-w-md">
            <CardHeader>
              <div className="mb-2 flex justify-center">
                <div className="bg-destructive/10 rounded-full p-3">
                  <AlertTriangle className="text-destructive h-8 w-8" />
                </div>
              </div>
              <CardTitle className="text-center">Something went wrong</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-center text-sm">
                An unexpected error occurred. Please try again or contact support if the problem
                persists.
              </p>
              {this.state.error && (
                <details className="bg-muted rounded-lg p-3">
                  <summary className="text-muted-foreground cursor-pointer text-xs font-medium">
                    Error details
                  </summary>
                  <pre className="text-muted-foreground mt-2 overflow-x-auto text-xs">
                    {this.state.error.message}
                  </pre>
                </details>
              )}
              <div className="flex justify-center gap-2">
                <Button variant="outline" onClick={() => window.location.reload()}>
                  Reload Page
                </Button>
                <Button onClick={this.handleReset} data-testid="retry-button">
                  Try Again
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )
    }

    return this.props.children
  }
}
