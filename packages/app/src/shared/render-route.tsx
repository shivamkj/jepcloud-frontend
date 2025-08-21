// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { protectedRoute } from 'auth/protected-route'
import { RenderQueryPage, useQuery } from 'core/react-query'
import { getProjectId } from 'core/routing/custom-utils'
import { routeToReactElement } from 'core/routing/render-route'
import { RouteObject } from 'core/routing/route-utils'
import { cloneElement } from 'react'
import { queryKeys } from './query-keys'

export function renderRoute(route: RouteObject): React.ReactNode {
  // Get Project Details
  const projectRoute = route.path.startsWith('/:pid')
  const projectDetails = useQuery({ ...queryKeys.project.detail(getProjectId()), enabled: projectRoute })

  const authBlocker = protectedRoute(route)
  if (authBlocker != null) return authBlocker

  return (
    <RenderQueryPage
      result={projectDetails}
      render={(_) => {
        const element = routeToReactElement(route)
        // @ts-expect-error
        return route.wrapper != null ? cloneElement(route.wrapper, { children: element }) : element
      }}
    />
  )
}
