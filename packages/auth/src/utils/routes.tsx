// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import EmailVerify from 'auth/pages/email-verify'
import EnterTOTP from 'auth/pages/enter-totp'
import Login from 'auth/pages/login'
import OAuthRedirect from 'auth/pages/oauth-redirect'
import Setup2FA from 'auth/pages/setup-2fa'
import NotFound from 'core/404-page'
import { Route, RouteObject, routeToReactElement } from 'core/routing/route-utils'
import { cloneElement } from 'react'
import { ErrorPage } from 'ui/notify/status-page'

export function renderRoute(route: RouteObject) {
  const element = routeToReactElement(route)

  return route.wrapper != null ? cloneElement(route.wrapper, { children: element }) : element
}

export const routes = {
  login: `/auth/:orgId`,
  toLogin: (orgId: string) => `/auth/${orgId}`,
  emailVerify: `/email-verify/:orgId`,
  toEmailVerify: (orgId: string) => `/email-verify/${orgId}`,
  oAuthRedirect: `/oauth-redirect`,
  enter2FA: `/2fa/:orgId`,
  toEnter2FA: (orgId: string) => `/2fa/${orgId}`,
  setup2FA: `/setup-2fa/:orgId`,
  toSetup2FA: (orgId: string) => `/setup-2fa/${orgId}`,
  error: `/error`,
  notFound: `/404`,
  // // --------------- Archived pages ---------------
  // emailSent: `/email-sent`,
  // emailLinkVerify: `/email-link-verify`,
}

export const allRoutes: RouteObject[] = [
  Route(routes.login, <Login />, 'Login', null),
  Route(routes.oAuthRedirect, <OAuthRedirect />, 'OAuth'),
  Route(routes.emailVerify, <EmailVerify />, 'Enter 2FA'),
  Route(routes.setup2FA, <Setup2FA />, 'Setup 2FA'),
  Route(routes.enter2FA, <EnterTOTP />, 'Enter TOTP'),
  Route(routes.error, <ErrorPage />, 'Error'),
  Route('*', <NotFound hideHomeNav />, 'Not Found'),
]

if (import.meta.env.DEV) {
  // allRoutes.push(Route(routes.emailSent, () => import('auth/pages/archive/email-sent'), 'Email Sent'))
  // allRoutes.push(Route(routes.emailLinkVerify, () => import('auth/pages/archive/email-link-verify'), 'Email Verify'))
}
