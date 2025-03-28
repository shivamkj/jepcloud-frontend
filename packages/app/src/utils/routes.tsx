// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ApplicationLayout } from 'app/components/application-layout'
import CI from 'app/pages/ci/list'
import ProvidersList from 'app/pages/config/providers/list'
import Monitoring from 'app/pages/monitoring/list'
import ProjectsPage from 'app/pages/projects'
import ServersList from 'app/pages/server/list'
import ServicesList from 'app/pages/services/list'
import TestPage from 'app/pages/test-ui'
import { Route, RouteObject } from 'core/routing/route-utils'
import { routes } from './route-paths'

const homeWrapper = <ApplicationLayout />

export const allRoutes: RouteObject[] = [
  Route(routes.login, () => import('app/pages/auth/login'), 'Login', null, { isPublic: true }),
  Route(routes.signup, () => import('app/pages/auth/signup'), 'Create Account', null, { isPublic: true }),
  Route(routes.oAuthRedirect, () => import('app/pages/auth/oauth-redirect'), 'OAuth', null, { isPublic: true }),
  Route(routes.enter2FA, () => import('app/pages/auth/2fa'), 'Enter 2FA', null, { isPublic: true }),
  Route(routes.emailSent, () => import('app/pages/auth/email-sent'), 'Email Login', null, { isPublic: true }),
  Route(routes.emailVerify, () => import('app/pages/auth/email-verify'), 'Verify Email', null, { isPublic: true }),
  // Onboarding & Project Setup
  Route(routes.verify, () => import('app/pages/onboarding/verify-identity'), 'Verification'),
  Route(routes.createAccount, () => import('app/pages/onboarding/account-details'), 'Create Account'),
  Route(routes.setup2FA, () => import('app/pages/onboarding/setup-2fa'), 'Setup 2FA'),
  Route(routes.createProject, () => import('app/pages/onboarding/setup-project/create-project'), 'Create Project'),
  Route(routes.setupCluster, () => import('app/pages/onboarding/setup-project/setup-cluster'), 'Setup Cluster'),
  // Project & Home Pages
  Route(routes.projects, <ProjectsPage />, 'Projects'),
  // Applications
  Route(routes.appsList, () => import('app/pages/apps/list'), 'Applications', homeWrapper),
  // Services
  Route(routes.servicesList, <ServicesList />, 'Services', homeWrapper),
  // Monitoring
  Route(routes.monitoringHome, <Monitoring />, 'Monitoring', homeWrapper),
  // CI/CD
  Route(routes.ciHome, <CI />, 'CI', homeWrapper),
  // Configuration
  Route(routes.listRepo, () => import('app/pages/config/repo/list'), 'Repositories', homeWrapper),
  Route(routes.listProviders, <ProvidersList />, 'Providers', homeWrapper),
  // Server Routes
  Route(routes.listServers, <ServersList />, 'All Servers', homeWrapper),
  Route(routes.createServers, () => import('app/pages/server/new'), 'New Server', homeWrapper),
  Route('*', () => import('app/pages/404'), 'Not Found'),
]

// Add test path only during development to easily test react & tailwind components in isolation
if (import.meta.env.DEV) {
  allRoutes.push(Route('/test', <TestPage />, 'Test', null, { isPublic: true }))
}
