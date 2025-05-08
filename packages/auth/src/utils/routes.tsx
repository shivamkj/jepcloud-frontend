// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Route, RouteObject } from 'core/routing/route-utils'

export const routes = {
  authenticate: `/:orgId`,
  // signup: `signup`,
  enter2FA: `2fa`,
  emailSent: `email-sent`,
  emailVerify: `email-verify`,
  oAuthRedirect: `oauth/redirect`,
  setup2FA: `setup-2fa`,
}

export const allRoutes: RouteObject[] = [
  Route(routes.authenticate, () => import('auth/pages/login'), 'Login', null, { isPublic: true }),
  // Route(routes.signup, () => import('auth/pages/signup'), 'Create Account', null, { isPublic: true }),
  Route(routes.oAuthRedirect, () => import('auth/pages/oauth-redirect'), 'OAuth', null, { isPublic: true }),
  Route(routes.enter2FA, () => import('auth/pages/2fa'), 'Enter 2FA', null, { isPublic: true }),
  Route(routes.emailSent, () => import('auth/pages/email-sent'), 'Email Login', null, { isPublic: true }),
  Route(routes.emailVerify, () => import('auth/pages/email-verify'), 'Verify Email', null, { isPublic: true }),
  Route(routes.setup2FA, () => import('auth/pages/setup-2fa'), 'Setup 2FA'),
  Route('*', () => import('core/404-page'), 'Not Found'),
]
