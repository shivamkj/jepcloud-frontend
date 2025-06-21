// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes as authRoutes } from 'auth/utils/routes'

export const onboardingInitial = '/onboarding'

export const routes = {
  ...authRoutes, // auth route
  listProjects: '/',
  servicesList: '/services',
  // onboarding
  createAccount: `${onboardingInitial}/create-account`,
  verify: `${onboardingInitial}/verify`,
  // Homepage routes
  createServers: '/servers/new',
  envGroupList: '/env',
  envGroupView: '/env/view',
  eventsList: '/events',
  // Services
  newService: '/service/new',
  serviceDetails: '/service/:id',
  toServiceDetails: (id: string) => `/service/${id}`,
  serviceMetrics: '/service/:id/metrics',
  toServiceMetrics: (id: string) => `/service/${id}/metrics`,
  serviceLogs: '/service/:id/logs',
  toServiceLogs: (id: string) => `/service/${id}/logs`,
  serviceEnvVars: '/service/:id/env',
  toServiceEnvVars: (id: string) => `/service/${id}/env`,
  serviceSettings: '/service/:id/settings',
  toServiceSettings: (id: string) => `/service/${id}/settings`,
  // settings
  billing: '/settings/billing',
  usersList: '/settings/user',
  newUser: '/settings/user/new',
  teamsList: '/settings/team',
  newTeam: '/settings/team/new',
  addUserToTeam: '/settings/team/add',
  domains: '/settings/domains',
  newDomain: '/settings/domains/new',
  domainDetails: '/settings/domains/:id',
  toDomainDetails: (id: string) => `/settings/domains/${id}`,
  providersList: '/providers',
  // Environments
  environmentList: '/environments',
  environmentCreate: '/environment/new',
  environmentView: '/environment/:id',
  toEnvironmentDetail: (id: string) => `/environment/${id}`,
  // Registries
  registryList: '/registries',
  registryCreate: '/registry/new',
  registryView: '/registry/:id',
  toRegistryDetail: (id: string) => `/registry/${id}`,
  // Projects
  createProject: `/project/new/create`,
  deleteProject: `/project/new/delete`,
  setupCluster: `/project/new/setup`,
  configureCluster: `/project/new/configure`,
  completeCluster: `/project/new/complete`,
}
