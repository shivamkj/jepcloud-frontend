// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { match } from 'path-to-regexp'
import { lazy, Suspense } from 'react'
import { SpinnerScreen } from 'ui/notify/spinner'

export interface RouteMatch {
  route: RouteObject
  params: Record<string, string>
}

export function findRoute(routes: RouteObject[], currentPath: string): RouteMatch {
  // First, try exact match for performance
  const exactRoute = routes.find((route) => route.path == currentPath)
  if (exactRoute) return { route: exactRoute, params: {} }

  // Then, try path parameter matching with precompiled matchers
  for (const route of routes) {
    if (route.matcher) {
      const result = route.matcher(currentPath)
      if (result) {
        return { route, params: result.params as Record<string, string> }
      }
    }
  }

  // Fallback to catch-all route
  const notFoundRoute = routes.find((route) => route.path === '*')
  if (notFoundRoute != null) return { route: notFoundRoute, params: {} }

  if (import.meta.env.DEV) {
    throw new Error("No route found in findRoute, please ensure '*' route is set as catch all 404")
  }
  throw new Error('Routing Error: route not found')
}

export function lazyDelayed(importPath: () => Promise<{ default: React.ComponentType<any> }>) {
  return lazy(async () => {
    await new Promise((resolve) => setTimeout(resolve, 3000))
    return await importPath()
  })
}

export interface RouteObject {
  title: string
  path: string
  matcher: ReturnType<typeof match> | undefined
  isPublic?: boolean
  element?: React.ReactElement
  wrapper: React.ReactElement | null
  lazy?: SuspenseElement
}

export type SuspenseElement = () => Promise<{ default: React.ComponentType<any> }>

interface RouteBuilderOptions {
  isPublic?: boolean
}

export function Route(
  path: string,
  component: React.ReactElement | SuspenseElement,
  title: string,
  wrapper: React.ReactElement | null = null,
  { isPublic }: RouteBuilderOptions = {}
): RouteObject {
  let element: React.ReactElement | undefined = undefined
  let lazy: SuspenseElement | undefined = undefined
  if (typeof component == 'function') lazy = component
  else element = component
  const matcher = path != '*' ? match(path, { decode: decodeURIComponent }) : undefined
  return { path, lazy, element, wrapper, title, isPublic, matcher }
}

export function routeToReactElement(route: RouteObject): React.ReactElement {
  let Element: React.ReactElement

  if (typeof route.lazy == 'function') {
    const SuspenseElement = lazy(route.lazy)
    Element = (
      <Suspense fallback={<SpinnerScreen />}>
        <SuspenseElement />
      </Suspense>
    )
  } else if (route.element != null) {
    Element = route.element
  } else {
    throw new Error('Invalid Route: Missing either element or suspense')
  }

  return Element
}
