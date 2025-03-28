// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import * as Sentry from '@sentry/browser'
import { Component, ErrorInfo, ReactNode } from 'react'
import { ErrorPage } from 'ui/notify/status-page'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(_: Error) {
    // Update state so the next render will show the fallback UI.
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    const { componentStack } = errorInfo

    try {
      Sentry.captureException(error, {
        captureContext: {
          tags: { errorBoundary: true },
          contexts: { react: { componentStack } },
        },
      })
    } catch {
      console.error('Error caught by boundary:', error, errorInfo)
    }
  }

  render(): ReactNode {
    if (this.state.hasError) return <ErrorPage />

    return this.props.children
  }
}
