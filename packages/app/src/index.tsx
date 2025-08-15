// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ConfirmDeleteDialog } from 'core/components/confirm-delete-component'
import { init } from 'core/init'
import { queryClient, QueryClientProvider, ReactQueryDevtools } from 'core/react-query'
import { initRouter } from 'core/routing'
import { Router } from 'core/routing/route-utils'
import { ToastManager } from 'core/toast-manager-component'
import { SmallScreenWarning } from 'ui/notify/small-screen-warning'
import 'ui/styles.css'
import { addHttpInterceptors } from './shared/interceptors'
import { renderRoute } from './shared/render-route'
import { routeObjects } from './shared/routes'

addHttpInterceptors()
initRouter(routeObjects)

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router renderRoute={renderRoute} />
      <ToastManager />
      {/* eslint-disable-next-line @typescript-eslint/no-unnecessary-condition */}
      {import.meta.env.DEV && ReactQueryDevtools && <ReactQueryDevtools initialIsOpen={true} client={queryClient} />}
      <ConfirmDeleteDialog />
      <SmallScreenWarning />
    </QueryClientProvider>
  )
}

init(<App />)
