// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ConfirmDeleteDialog } from 'fe/core/components/confirm-delete-component'
import { init } from 'fe/core/init'
import { queryClient, QueryClientProvider, ReactQueryDevtools } from 'fe/core/react-query'
import { addInterceptors } from 'fe/core/request'
import { initRouter } from 'fe/core/routing'
import { Router } from 'fe/core/routing/route-utils'
import { ToastManager } from 'fe/core/toast-manager-component'
import { SmallScreenWarning } from 'fe/ui/notify/small-screen-warning'
import 'ui/styles.css'
import { onError, onRequest, onResponse } from './shared/interceptors'
import { renderRoute } from './shared/render-route'
import { routeObjects } from './shared/routes'

addInterceptors({ onRequest, onResponse, onError })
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
