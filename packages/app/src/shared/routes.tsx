// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import ServicesList from 'app/base-services/list-services'
import { ServiceWrapper } from 'app/service'
import { settingsWrapper, settingsWrapperMd } from 'app/settings'
import { CreateEnvironmentPage } from 'app/settings/environement/create-environment'
import { ListEnvironmentsPage } from 'app/settings/environement/list-environments'
import { ViewEnvironmentPage } from 'app/settings/environement/view-environment'
import { CreateRegistryPage } from 'app/settings/registry/create-registry'
import { ViewRegistryPage } from 'app/settings/registry/view-registry'
import { ApplicationLayout } from 'app/shared/application-layout'
import { routeObjects as authRouteObjects } from 'auth/utils/routes'
import { Route, RouteObject } from 'fe/core/routing/route-utils'
import { homeSidebarMenus } from './menu'
import { routes } from './route-paths'

const homeWrapper = <ApplicationLayout menuList={homeSidebarMenus} />
const serviceWrapper = <ServiceWrapper />

export const routeObjects: RouteObject[] = [
  ...authRouteObjects,
  Route(routes.servicesList, <ServicesList />, 'Services', homeWrapper),
  // App Services
  Route(routes.newService, () => import('app/service/new-service'), 'New Backend', homeWrapper),
  Route(routes.serviceDetails, () => import('app/service/events-list'), 'Service', serviceWrapper),
  Route(routes.serviceMetrics, () => import('app/service/metrics'), 'Metrics', serviceWrapper),
  Route(routes.serviceLogs, () => import('app/service/logs'), 'Logs', serviceWrapper),
  Route(routes.serviceEnvVars, () => import('app/service/env-vars'), 'Env-Vars', serviceWrapper),
  Route(routes.serviceSettings, () => import('app/service/settings'), 'Settings', serviceWrapper),
  // Load Balancers
  Route(routes.loadBalancers, () => import('app/lb/load-balancers'), 'Load Balancer', homeWrapper),
  Route(routes.newLoadBalancer, () => import('app/lb/new-load-balancer'), 'New Load Balancer', homeWrapper),
  // Env Vars
  Route(routes.envGroupList, () => import('app/env-vars/list-env-vars'), 'Env Groups', homeWrapper),
  Route(routes.envGroupView, () => import('app/env-vars/view-env-vars'), 'Env Groups', homeWrapper),
  // Events
  Route(routes.eventsList, () => import('app/events/list-events'), 'Events', homeWrapper),
  // Settings
  Route(routes.billing, () => import('app/settings/billing'), 'Billing', settingsWrapper),
  // Git Accounts
  Route(routes.gitAccounts, () => import('app/settings/git-accounts'), 'Git Accounts', settingsWrapper),
  Route(routes.gitOauthRedirect, () => import('app/settings/git-accounts/oauth'), 'OAuth', null, { isPublic: true }),
  Route(routes.gitOauthCallback, () => import('app/settings/git-accounts/oauth'), 'OAuth', null, { isPublic: true }),
  Route(routes.githubAppInstall, () => import('app/settings/git-accounts/oauth'), 'OAuth', null, { isPublic: true }),
  // Users
  Route(routes.usersList, () => import('app/settings/users/list-users'), 'Users', settingsWrapper),
  Route(routes.newUser, () => import('app/settings/users/new-user'), 'New User', settingsWrapper),
  Route(routes.teamsList, () => import('app/settings/teams/list-teams'), 'Teams', settingsWrapper),
  Route(routes.newTeam, () => import('app/settings/teams/new-team'), 'New Team', settingsWrapper),
  Route(routes.addUserToTeam, () => import('app/settings/teams/add-user-to-team'), 'Add User', settingsWrapper),
  // Domains
  Route(routes.domains, () => import('app/settings/domains/domains-list'), 'Domains', settingsWrapper),
  Route(routes.newDomain, () => import('app/settings/domains/new-domain'), 'New Domain', settingsWrapper),
  Route(routes.domainDetails, () => import('app/settings/domains/domain-details'), 'Details', settingsWrapper),
  Route(routes.newSubDomain, () => import('app/settings/domains/new-sub-domain'), 'New SubDomain', settingsWrapper),
  // Environments
  Route(routes.environmentList, <ListEnvironmentsPage />, 'Environments', settingsWrapper),
  Route(routes.environmentCreate, <CreateEnvironmentPage />, 'New Environment', settingsWrapper),
  Route(routes.environmentView, <ViewEnvironmentPage />, 'Environment', settingsWrapper),
  // Registries
  Route(routes.registryList, () => import('app/settings/registry/list-registry'), 'Registries', settingsWrapper),
  Route(routes.registryCreate, <CreateRegistryPage />, 'New Registry', settingsWrapperMd),
  Route(routes.registryView, <ViewRegistryPage />, 'Registry', settingsWrapperMd),
  // Projects
  Route(routes.listProjects, () => import('app/projects/list-projects'), 'Projects'),
  Route(routes.createProject, () => import('app/projects/create-project'), 'Create'),
  Route(routes.configureCluster, () => import('app/projects/configure-project'), 'Configure'),
  Route(routes.deleteProject, () => import('app/projects/delete-project'), 'Delete'),
  // Misc
  Route('*', () => import('fe/core/components/404-page'), 'Not Found')
]

// Add test path only during development to easily test react & tailwind components in isolation
if (import.meta.env.DEV) {
  const { TestPage } = await import('ai-gen-test/page')
  routeObjects.push(Route('/test', <TestPage />, 'Test', null, { isPublic: true }))
}
