// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { lazy } from 'react'

export function findRoute(routes: RouteObject[], currentPath: string): RouteObject {
  const foundRoute = routes.find((route) => route.path === currentPath)
  if (foundRoute != null) return foundRoute

  const notFoundRoute = routes.find((route) => route.path === '*')
  if (notFoundRoute != null) return notFoundRoute
  else {
    if (import.meta.env.DEV) {
      throw new Error("No route found in findRoute, please ensure '*' route is set as catch all 404")
    }
    throw new Error('Routing Error: route not found')
  }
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
  return { path, lazy, element, wrapper, title, isPublic }
}
