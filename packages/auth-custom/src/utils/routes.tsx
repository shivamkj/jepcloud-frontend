// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import EmailVerify from 'auth-custom/pages/email-verify'
import EnterTOTP from 'auth-custom/pages/enter-totp'
import FindOrg from 'auth-custom/pages/find-org'
import Login from 'auth-custom/pages/login'
import OAuthRedirect from 'auth-custom/pages/oauth-redirect'
import Setup2FA from 'auth-custom/pages/setup-2fa'
import { Route, RouteObject, routeToReactElement } from 'core/routing/route-utils'
import { cloneElement } from 'react'
import { ErrorPage } from 'ui/notify/status-page'

export function renderRoute(route: RouteObject) {
  const element = routeToReactElement(route)

  return route.wrapper != null ? cloneElement(route.wrapper, { children: element }) : element
}

export const routes = {
  root: `/`,
  login: `/auth/:orgId`,
  toLogin: (orgId: number) => `/auth/${orgId}`,
  emailVerify: `/email-verify/:orgId`,
  toEmailVerify: (orgId: number) => `/email-verify/${orgId}`,
  oAuthRedirect: `/oauth-redirect`,
  enter2FA: `/2fa/:orgId`,
  toEnter2FA: (orgId: number) => `/2fa/${orgId}`,
  setup2FA: `/setup-2fa/:orgId`,
  toSetup2FA: (orgId: number) => `/setup-2fa/${orgId}`,
  error: `/error`,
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
  Route('*', <FindOrg />, 'Error'),
]

if (import.meta.env.DEV) {
  // allRoutes.push(Route(routes.emailSent, () => import('auth/pages/archive/email-sent'), 'Email Sent'))
  // allRoutes.push(Route(routes.emailLinkVerify, () => import('auth/pages/archive/email-link-verify'), 'Email Verify'))
}
