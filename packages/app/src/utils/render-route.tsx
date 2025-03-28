// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { onboardingRoute } from 'app/pages/onboarding/components/onbording-step'
import { useQuery } from 'core/react-query'
import { Navigate, useLocation } from 'core/routing'
import { RouteObject } from 'core/routing/route-utils'
import { cloneElement, lazy, Suspense } from 'react'
import { SpinnerScreen } from 'ui/notify/spinner'
import { useAuth, userQueryArgs } from './auth'
import { authInitial, onboardingInitial, routes } from './route-paths'

export function renderRoute(route: RouteObject) {
  const { pathname } = useLocation()
  const loggedIn = useAuth((s) => s.loggedIn)

  const { data: user, isLoading } = useQuery({
    ...userQueryArgs,
    enabled: loggedIn,
    throwOnError: true,
  })

  if (isLoading) return <SpinnerScreen />

  // If not logged in and trying to access any private page, then redirect to login route
  if (!route.isPublic && !loggedIn) {
    return <Navigate to={routes.login} replace />
  }

  // If already authenticated, and opens login/onboarding page, then redirect to home page
  if (
    (loggedIn && pathname.startsWith(authInitial)) ||
    (user?.onboarding == null && pathname.startsWith(onboardingInitial))
  ) {
    return <Navigate to="/" replace />
  }

  // If in onboarding state and trying to navigate to any other page, then redirect as per current step
  if (user?.onboarding != null && !pathname.startsWith(onboardingInitial)) {
    return <Navigate to={onboardingRoute()} replace />
  }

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

  return route.wrapper != null ? cloneElement(route.wrapper, { children: Element }) : Element
}
