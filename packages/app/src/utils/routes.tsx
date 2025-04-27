// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ApplicationLayout } from 'app/components/application-layout'
import { containerXl } from 'app/components/container'
import CI from 'app/pages/ci/list'
import { CreateEnvironmentPage } from 'app/pages/config/environement/create-environment'
import { EnvironmentsList } from 'app/pages/config/environement/environments-page'
import { ViewEnvironmentPage } from 'app/pages/config/environement/view-environment'
import ProvidersList from 'app/pages/config/providers/list'
import { ProvisionDB } from 'app/pages/db/provision-db'
import Monitoring from 'app/pages/monitoring/list'
import ProjectsPage from 'app/pages/projects/list-projects'
import ServicesList from 'app/pages/services/listing'
import { settingsWrapper } from 'app/pages/settings'
import { Route, RouteObject } from 'core/routing/route-utils'
import { mainSidebarMenus } from './menu'
import { routes } from './route-paths'

const homeWrapper = <ApplicationLayout menuList={mainSidebarMenus} />

export const allRoutes: RouteObject[] = [
  Route(routes.login, () => import('app/pages/auth/login'), 'Login', null, { isPublic: true }),
  Route(routes.signup, () => import('app/pages/auth/signup'), 'Create Account', null, { isPublic: true }),
  Route(routes.oAuthRedirect, () => import('app/pages/auth/oauth-redirect'), 'OAuth', null, { isPublic: true }),
  Route(routes.enter2FA, () => import('app/pages/auth/2fa'), 'Enter 2FA', null, { isPublic: true }),
  Route(routes.emailSent, () => import('app/pages/auth/email-sent'), 'Email Login', null, { isPublic: true }),
  Route(routes.emailVerify, () => import('app/pages/auth/email-verify'), 'Verify Email', null, { isPublic: true }),
  // Onboarding Pages
  Route(routes.verify, () => import('app/pages/onboarding/verify-identity'), 'Verification'),
  Route(routes.createAccount, () => import('app/pages/onboarding/account-details'), 'Create Account'),
  Route(routes.setup2FA, () => import('app/pages/onboarding/setup-2fa'), 'Setup 2FA'),
  // Project Pages
  Route(routes.projects, <ProjectsPage />, 'Projects'),
  Route(routes.createProject, () => import('app/pages/projects/create-project'), 'Create'),
  Route(routes.setupCluster, () => import('app/pages/projects/setup-cluster'), 'Setup'),
  Route(routes.configureCluster, () => import('app/pages/projects/configure-project'), 'Configure'),
  Route(routes.deleteProject, () => import('app/pages/projects/delete-project'), 'Delete'),
  Route(routes.completeCluster, () => import('app/pages/projects/complete-setup'), 'Complete'),
  // Services
  Route(routes.servicesList, <ServicesList />, 'Services', homeWrapper),
  // Monitoring
  Route(routes.monitoringHome, <Monitoring />, 'Monitoring', homeWrapper),
  // CI/CD
  Route(routes.ciHome, <CI />, 'CI', homeWrapper),
  // Settings
  Route(routes.listRepo, () => import('app/pages/config/repo/list'), 'Repositories', settingsWrapper),
  Route(routes.providersList, <ProvidersList />, 'Providers', settingsWrapper),
  Route(routes.environmentList, <EnvironmentsList />, 'Environments', settingsWrapper),
  Route(routes.environmentCreate, <CreateEnvironmentPage />, 'New Environment', containerXl),
  Route(routes.environmentView, <ViewEnvironmentPage />, 'Environment', containerXl),
  // Databases
  Route(routes.provisionDb, <ProvisionDB />, 'Environment', containerXl),
  // Server Routes
  Route(routes.createServers, () => import('app/pages/services/create-new-server'), 'New Server', homeWrapper),
  Route('*', () => import('app/pages/404'), 'Not Found'),
]

// Add test path only during development to easily test react & tailwind components in isolation
if (import.meta.env.DEV) {
  const { TestPage } = await import('ai-gen-test/index')
  allRoutes.push(Route('/test', <TestPage />, 'Test', null, { isPublic: true }))
}
