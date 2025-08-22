// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useAuth, userQuery } from 'auth/auth'
import { authRoutes } from 'auth/utils/routes'
import { useQuery } from 'core/react-query'
import { useLocation } from 'core/routing'
import { Navigate } from 'core/routing/components'
import { getProjectId } from 'core/routing/custom-utils'
import { routeToReactElement } from 'core/routing/render-route'
import { RouteObject } from 'core/routing/route-utils'
import { cloneElement } from 'react'
import { SpinnerScreen } from 'ui/notify/spinner'
import { ErrorPage } from 'ui/notify/status-page'
import { queryKeys } from './query-keys'

export function renderRoute(route: RouteObject): React.ReactNode {
  const loggedIn = useAuth((s) => s.loggedIn)
  const { pathname } = useLocation()
  const { isLoading } = useQuery({
    ...userQuery,
    enabled: loggedIn,
    throwOnError: true
  })

  // Get Project Details
  const projectRoute = route.path.startsWith('/:pid')
  const projectDetails = useQuery({ ...queryKeys.project.detail(getProjectId()), enabled: !isLoading && projectRoute })

  if (isLoading || projectDetails.isFetching) return <SpinnerScreen />

  // If not logged in and trying to access any private page, then redirect to login route
  if (!loggedIn && !route.isPublic) {
    return <Navigate to={authRoutes.login} replace />
  }

  // If already authenticated, and opens auth pages, then redirect to home page
  if (loggedIn && pathname.startsWith('/auth')) {
    return <Navigate to="/" replace />
  }

  if (projectDetails.isError) return <ErrorPage message="Error occurred while fetching Project" />

  const element = routeToReactElement(route)
  // @ts-expect-error
  return route.wrapper != null ? cloneElement(route.wrapper, { children: element }) : element
}
