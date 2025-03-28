// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useEffect } from 'react'
import { create } from 'zustand'
import { findRoute, RouteObject } from './route-utils'

export { Link, Navigate } from './components'
export { useQueryParam, useQueryParams } from './query-param'

interface RouterState {
  currentPath: string
  search: string
  hash: string
  state: any
}

interface RouterStore extends RouterState {
  setLocation: (state: RouterState) => void
}

const useRouterStore = create<RouterStore>((set) => ({
  currentPath: window.location.pathname,
  search: window.location.search,
  hash: window.location.hash,
  state: null,
  setLocation: (state: RouterState) => set(state),
}))

interface NavigateOptions {
  replace?: boolean
  state?: any
}
type NavigateTo = string | number

export function navigate(to: NavigateTo, options?: NavigateOptions) {
  // Handle numerical back/forward navigation
  if (typeof to === 'number') {
    window.history.go(to)
    return
  }

  // Handle regular navigation
  if (options?.replace) {
    window.history.replaceState(null, '', to)
  } else {
    window.history.pushState(null, '', to)
  }

  const { setLocation } = useRouterStore.getState()

  setLocation({
    currentPath: window.location.pathname,
    search: window.location.search,
    hash: window.location.hash,
    state: options?.state,
  })
}

export type RenderRoute = (route: RouteObject) => JSX.Element

interface RouterProps {
  allRoutes: RouteObject[]
  renderRoute: RenderRoute
}

export function Router({ allRoutes, renderRoute }: RouterProps) {
  const { setLocation, currentPath } = useRouterStore()

  const currentRoute = findRoute(allRoutes, currentPath)

  useEffect(() => {
    function handleLocationChange() {
      setLocation({
        currentPath: window.location.pathname,
        search: window.location.search,
        hash: window.location.hash,
        state: null,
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
