// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useQuery } from 'core/react-query'
import { Navigate, useLocation } from 'core/routing'
import { RouteObject } from 'core/routing/route-utils'
import { SpinnerScreen } from 'ui/notify/spinner'
import { useAuth, userQueryArgs } from './auth'
import { routes } from './utils/routes'

export function protectedRoute(route: RouteObject): React.ReactNode | undefined {
  const loggedIn = useAuth((s) => s.loggedIn)
  const { pathname } = useLocation()
  const { isLoading } = useQuery({
    ...userQueryArgs,
    enabled: loggedIn,
    throwOnError: true,
  })

  if (isLoading) return <SpinnerScreen />

  // If not logged in and trying to access any private page, then redirect to login route
  if (!loggedIn && !route.isPublic) {
    return <Navigate to={routes.login} replace />
  }

  // If already authenticated, and opens auth pages, then redirect to home page
  if (loggedIn && pathname.startsWith('/auth')) {
    return <Navigate to="/" replace />
  }

  return null
}
