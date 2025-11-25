// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useAuth, userQuery } from 'auth/auth'
import { authRoutes } from 'auth/utils/routes'
import { useQuery } from 'fe/core/react-query'
import { getProjectId, useLocation } from 'fe/core/routing'
import { Navigate } from 'fe/core/routing/components'
import { routeToReactElement } from 'fe/core/routing/render-route'
import { RouteObject } from 'fe/core/routing/route-utils'
import { SpinnerScreen } from 'fe/ui/notify/spinner'
import { ErrorPage } from 'fe/ui/notify/status-page'
import { getProject } from './query-func'
import { project } from './query-keys'
import { routes } from './route-paths'

export function renderRoute(route: RouteObject): React.ReactElement {
  const loggedIn = useAuth((s) => s.loggedIn)
  const { pathname } = useLocation()
  const { isLoading } = useQuery({
    ...userQuery,
    enabled: loggedIn && !route.isPublic,
    throwOnError: true
  })

  // Get Project Details
  const projectRoute = route.path.startsWith('/:pid')
  const projectDetails = useQuery({
    queryKey: project(getProjectId()),
    queryFn: getProject,
    enabled: !isLoading && projectRoute
  })

  if (isLoading || projectDetails.isFetching) return <SpinnerScreen />

  // If not logged in and trying to access any private page, then redirect to login route
  if (!loggedIn && !route.isPublic) {
    return <Navigate to={authRoutes.login} replace />
  }

  // If already authenticated, and opens auth pages, then redirect to home page
  if (loggedIn && pathname.startsWith('/auth')) {
    return <Navigate to={routes.listProjects} replace />
  }

  if (projectDetails.isError) return <ErrorPage message="Error occurred while fetching Project" />

  return routeToReactElement(route)
}
