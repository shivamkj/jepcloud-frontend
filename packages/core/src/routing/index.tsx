// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useEffect } from 'react'
import { create, StoreApi, UseBoundStore } from 'zustand'
import { findRoute, RouteObject } from './route-utils'

export { Link, Navigate } from './components'
export { useQueryParam, useQueryParams } from './query-param'

interface RouterState {
  currentPath: string
  search: string
  hash: string
  state: any
  currentRoute: RouteObject
  params: Record<string, string>
}

interface RouterStore extends RouterState {
  allRoutes: RouteObject[]
  setLocation: (state: RouterState) => void
}

let useRouterStore: UseBoundStore<StoreApi<RouterStore>>

export function initRouter(allRoutes: RouteObject[]) {
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  if (useRouterStore != null) {
    console.warn('router already initialized')
    return
  }

  useRouterStore = create<RouterStore>((set) => {
    const currentPath = window.location.pathname
    const { params, route } = findRoute(allRoutes, currentPath)
    return {
      currentPath,
      search: window.location.search,
      hash: window.location.hash,
      state: undefined,
      allRoutes,
      currentRoute: route,
      params,
      setLocation: (state: RouterState) => set(state),
    }
  })
}

interface NavigateOptions {
  replace?: boolean
  state?: any
}
type NavigateTo = string | number

export function navigate(to: NavigateTo, options?: NavigateOptions) {
  // Handle numerical back/forward navigation
  if (typeof to === 'number') {
    window.history.go(to)
    updateRouter(options?.state)
    return
  }

  // Handle regular navigation
  if (options?.replace) {
    window.history.replaceState(null, '', to)
  } else {
    window.history.pushState(null, '', to)
  }

  updateRouter(options?.state)
}

function updateRouter(state: any) {
  // Using setTimeout, so that we get the latest window.location after navigation
  setTimeout(() => __updateRouter(state), 10)
}

function __updateRouter(state: any) {
  const { setLocation, allRoutes } = useRouterStore.getState()
  const currentPath = window.location.pathname
  const { params, route } = findRoute(allRoutes, currentPath)

  setLocation({
    currentPath: currentPath,
    search: window.location.search,
    hash: window.location.hash,
    state: state,
    currentRoute: route,
    params,
  })
}

export type RenderRoute = (route: RouteObject) => JSX.Element

interface RouterProps {
  renderRoute: RenderRoute
}

export function Router({ renderRoute }: RouterProps) {
  const currentPath = useRouterStore((s) => s.currentPath)
  const currentRoute = useRouterStore((s) => s.currentRoute)
  const { setLocation, allRoutes } = useRouterStore.getState()

  useEffect(() => {
    function handleLocationChange() {
      const { params, route } = findRoute(allRoutes, currentPath)

      setLocation({
        currentPath: window.location.pathname,
        search: window.location.search,
        hash: window.location.hash,
        state: null,
        currentRoute: route,
        params,
      })
    }

    window.addEventListener('popstate', handleLocationChange)
    return () => window.removeEventListener('popstate', handleLocationChange)
  }, [])

  useEffect(() => {
    document.title = currentRoute.title
  }, [currentPath])

  return renderRoute(currentRoute)
}

export function useLocation<T = any>() {
  const { currentPath, search, hash, state } = useRouterStore.getState()

  return {
    pathname: currentPath,
    search,
    hash,
    state: state as T,
  }
}

export function useParams<T>(): T {
  const { params } = useRouterStore.getState()

  return params as T
}
