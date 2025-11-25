// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import EmailVerify from 'auth/pages/email-verify'
import EnterTOTP from 'auth/pages/enter-totp'
import Login from 'auth/pages/login'
import OAuthRedirect from 'auth/pages/oauth-redirect'
import Setup2FA from 'auth/pages/setup-2fa'
import { Route, RouteObject } from 'fe/core/routing/route-utils'
import { ErrorPage } from 'fe/ui/notify/status-page'

export const authRoutes = {
  login: `/auth`,
  emailVerify: `/auth/email-verify`,
  oAuthRedirect: `/auth/oauth-redirect`,
  enter2FA: `/auth/2fa`,
  setup2FA: `/auth/2fa/setup`,
  error: `/auth/error`
  // --------------- Archived pages ---------------
  // emailSent: `/auth/email/sent`,
  // emailLinkVerify: `/auth/email/verify`,
}

export const routeObjects: RouteObject[] = [
  Route(authRoutes.login, <Login />, 'Login', null, { isPublic: true }),
  Route(authRoutes.oAuthRedirect, <OAuthRedirect />, 'OAuth', null, { isPublic: true }),
  Route(authRoutes.emailVerify, <EmailVerify />, 'Enter 2FA', null, { isPublic: true }),
  Route(authRoutes.setup2FA, <Setup2FA />, 'Setup 2FA', null, { isPublic: true }),
  Route(authRoutes.enter2FA, <EnterTOTP />, 'Enter TOTP', null, { isPublic: true }),
  Route(authRoutes.error, <ErrorPage />, 'Error', null, { isPublic: true })
]

if (import.meta.env.DEV) {
  // allRoutes.push(Route(routes.emailSent, () => import('auth/pages/archive/email-sent'), 'Email Sent'))
  // allRoutes.push(Route(routes.emailLinkVerify, () => import('auth/pages/archive/email-link-verify'), 'Email Verify'))
}
