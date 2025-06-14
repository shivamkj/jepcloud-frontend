// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { addHttpInterceptors } from 'app/core/interceptors'
import { AuthProvider } from 'auth/auth-provider'
import { init } from 'core/init'
import { queryClient, QueryClientProvider, ReactQueryDevtools } from 'core/react-query'
import { initRouter, Router } from 'core/routing'
import { ToastManager } from 'core/toast-manager'
import { SmallScreenWarning } from 'ui/notify/small-screen-warning'
import 'ui/styles.css'
import { allRoutes, renderRoute } from './utils/routes'

addHttpInterceptors()
initRouter(allRoutes)

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <Router renderRoute={renderRoute} />
        <ToastManager />
        {/* eslint-disable-next-line @typescript-eslint/no-unnecessary-condition */}
        {import.meta.env.DEV && ReactQueryDevtools && <ReactQueryDevtools initialIsOpen={true} client={queryClient} />}
        <SmallScreenWarning />
      </QueryClientProvider>
    </AuthProvider>
  )
}

init(<App />)
