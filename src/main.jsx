import React, { useEffect, useLayoutEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AppStoreProvider } from './context/AppStore.jsx'
import { PwaInstallProvider } from './context/PwaInstallContext.jsx'
import { ErrorBoundary } from './components/ErrorBoundary.jsx'
import { CodeSnapIntroGate } from './components/CodeSnapIntro.jsx'
import App from './App.jsx'

function Root() {
  useLayoutEffect(() => {
    document.documentElement.classList.add('app-ready')
  }, [])

  useEffect(() => {
    import('virtual:pwa-register').then(({ registerSW }) => registerSW({ immediate: true }))
  }, [])
  return (
    <React.StrictMode>
      <BrowserRouter>
        <CodeSnapIntroGate>
          <ErrorBoundary>
            <AppStoreProvider>
              <PwaInstallProvider>
                <App />
              </PwaInstallProvider>
            </AppStoreProvider>
          </ErrorBoundary>
        </CodeSnapIntroGate>
      </BrowserRouter>
    </React.StrictMode>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<Root />)
