// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ConfirmDeleteDialog } from 'core/confirm-delete'
import { queryClient, QueryClientProvider, ReactQueryDevtools } from 'core/react-query'
import { initRouter, Router } from 'core/routing'
import { ToastManager } from 'core/toast-manager'
import { SmallScreenWarning } from 'ui/notify/small-screen-warning'
import 'ui/styles.css'
import { describeError } from './utils/helpers'
import { addHttpInterceptors } from './utils/interceptors'
import { renderRoute } from './utils/render-route'
import { allRoutes } from './utils/routes'

addHttpInterceptors()
initRouter(allRoutes)
window.describeError = describeError

export default function App() {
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
