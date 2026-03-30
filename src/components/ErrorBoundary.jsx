import React from 'react'
import { Link } from 'react-router-dom'
import './ErrorBoundary.css'

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary', error, info)
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary-root" role="alert">
          <div className="error-boundary-root__glow" aria-hidden />
          <main className="error-boundary">
            <article className="error-boundary__panel">
              <p className="error-boundary__eyebrow">System Reboot</p>
              <h1 className="error-boundary__title">Die Oberfläche hat einen kritischen Fehler</h1>
              <p className="error-boundary__lead">
                Dein Fortschritt bleibt im Browser (IndexedDB) erhalten. Starte die Oberfläche neu oder kehre zum Hub
                zurück.
              </p>
              <div className="error-boundary__actions">
                <button type="button" className="btn btn--primary error-boundary__btn" onClick={() => window.location.reload()}>
                  Neu starten
                </button>
                <Link to="/" className="btn btn--ghost error-boundary__btn" onClick={this.handleReset}>
                  Zum Hub
                </Link>
              </div>
            </article>
          </main>
        </div>
      )
    }
    return this.props.children
  }
}
