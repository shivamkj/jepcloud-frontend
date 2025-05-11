// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Route, RouteObject } from 'core/routing/route-utils'

export const routes = {
  authenticate: `/auth/:orgId`,
  enter2FA: `/email-2fa`,
  oAuthRedirect: `/oauth/redirect`,
  enterTotp: `/totp-2fa`,
  setup2FA: `/setup-2fa`,
}

export const allRoutes: RouteObject[] = [
  Route(routes.authenticate, () => import('auth/pages/login'), 'Login', null),
  Route(routes.oAuthRedirect, () => import('auth/pages/oauth-redirect'), 'OAuth', null),
  Route(routes.enter2FA, () => import('auth/pages/email-2fa'), 'Enter 2FA', null),
  Route(routes.setup2FA, () => import('auth/pages/setup-totp'), 'Setup 2FA'),
  Route(routes.enterTotp, () => import('auth/pages/enter-totp'), 'Enter TOTP'),
  Route('*', () => import('core/404-page'), 'Not Found'),
]
