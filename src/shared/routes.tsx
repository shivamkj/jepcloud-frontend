// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import ServicesList from '@/base-services/list-services'
import { ServiceWrapper } from '@/service'
import { settingsWrapper, settingsWrapperMd } from '@/settings'
import { CreateEnvironmentPage } from '@/settings/environement/create-environment'
import { ListEnvironmentsPage } from '@/settings/environement/list-environments'
import { ViewEnvironmentPage } from '@/settings/environement/view-environment'
import { CreateRegistryPage } from '@/settings/registry/create-registry'
import { ViewRegistryPage } from '@/settings/registry/view-registry'
import { ApplicationLayout } from '@/shared/application-layout'
import { routeObjects as authRouteObjects } from 'auth/utils/routes'
import { Route, RouteObject } from 'core/routing/route-utils'
import { homeSidebarMenus } from './menu'
import { routes } from './route-paths'

const homeWrapper = <ApplicationLayout menuList={homeSidebarMenus} />
const serviceWrapper = <ServiceWrapper />

export const routeObjects: RouteObject[] = [
  ...authRouteObjects,
  Route(routes.servicesList, <ServicesList />, 'Services', homeWrapper),
  // App Services
  Route(routes.newService, () => import('@/service/new-service'), 'New Backend', homeWrapper),
  Route(routes.serviceDetails, () => import('@/service/events-list'), 'Service', serviceWrapper),
  Route(routes.serviceMetrics, () => import('@/service/metrics'), 'Metrics', serviceWrapper),
  Route(routes.serviceLogs, () => import('@/service/logs'), 'Logs', serviceWrapper),
  Route(routes.serviceEnvVars, () => import('@/service/env-vars'), 'Env-Vars', serviceWrapper),
  Route(routes.serviceSettings, () => import('@/service/settings'), 'Settings', serviceWrapper),
  // Load Balancers
  Route(routes.loadBalancers, () => import('@/lb/load-balancers'), 'Load Balancer', homeWrapper),
  Route(routes.newLoadBalancer, () => import('@/lb/new-load-balancer'), 'New Load Balancer', homeWrapper),
  // Env Vars
  Route(routes.envGroupList, () => import('@/env-vars/list-env-vars'), 'Env Groups', homeWrapper),
  Route(routes.envGroupView, () => import('@/env-vars/view-env-vars'), 'Env Groups', homeWrapper),
  // Events
  Route(routes.eventsList, () => import('@/events/list-events'), 'Events', homeWrapper),
  // Settings
  Route(routes.billing, () => import('@/settings/billing'), 'Billing', settingsWrapper),
  // Git Accounts
  Route(routes.gitAccounts, () => import('@/settings/git-accounts'), 'Git Accounts', settingsWrapper),
  Route(routes.gitOauthRedirect, () => import('@/settings/git-accounts/oauth'), 'OAuth', null, { isPublic: true }),
  Route(routes.gitOauthCallback, () => import('@/settings/git-accounts/oauth'), 'OAuth', null, { isPublic: true }),
  Route(routes.githubAppInstall, () => import('@/settings/git-accounts/oauth'), 'OAuth', null, { isPublic: true }),
  // Users
  Route(routes.usersList, () => import('@/settings/users/list-users'), 'Users', settingsWrapper),
  Route(routes.newUser, () => import('@/settings/users/new-user'), 'New User', settingsWrapper),
  Route(routes.teamsList, () => import('@/settings/teams/list-teams'), 'Teams', settingsWrapper),
  Route(routes.newTeam, () => import('@/settings/teams/new-team'), 'New Team', settingsWrapper),
  Route(routes.addUserToTeam, () => import('@/settings/teams/add-user-to-team'), 'Add User', settingsWrapper),
  // Domains
  Route(routes.domains, () => import('@/settings/domains/domains-list'), 'Domains', settingsWrapper),
  Route(routes.newDomain, () => import('@/settings/domains/new-domain'), 'New Domain', settingsWrapper),
  Route(routes.domainDetails, () => import('@/settings/domains/domain-details'), 'Details', settingsWrapper),
  Route(routes.newSubDomain, () => import('@/settings/domains/new-sub-domain'), 'New SubDomain', settingsWrapper),
  // Environments
  Route(routes.environmentList, <ListEnvironmentsPage />, 'Environments', settingsWrapper),
  Route(routes.environmentCreate, <CreateEnvironmentPage />, 'New Environment', settingsWrapper),
  Route(routes.environmentView, <ViewEnvironmentPage />, 'Environment', settingsWrapper),
  // Registries
  Route(routes.registryList, () => import('@/settings/registry/list-registry'), 'Registries', settingsWrapper),
  Route(routes.registryCreate, <CreateRegistryPage />, 'New Registry', settingsWrapperMd),
  Route(routes.registryView, <ViewRegistryPage />, 'Registry', settingsWrapperMd),
  // Projects
  Route(routes.listProjects, () => import('@/projects/list-projects'), 'Projects'),
  Route(routes.createProject, () => import('@/projects/create-project'), 'Create'),
  Route(routes.configureCluster, () => import('@/projects/configure-project'), 'Configure'),
  Route(routes.deleteProject, () => import('@/projects/delete-project'), 'Delete'),
  // Misc
  Route('*', () => import('core/components/404-page'), 'Not Found')
]
