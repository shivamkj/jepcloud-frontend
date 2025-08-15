// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { protectedRoute } from 'auth/protected-route'
import { routeToReactElement } from 'core/routing/render-route'
import { RouteObject } from 'core/routing/route-utils'
import { cloneElement } from 'react'

export function renderRoute(route: RouteObject): React.ReactNode {
  const authBlocker = protectedRoute(route)
  if (authBlocker != null) return authBlocker

  const element = routeToReactElement(route)
  // @ts-expect-error
  return route.wrapper != null ? cloneElement(route.wrapper, { children: element }) : element
}
