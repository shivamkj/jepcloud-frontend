// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { authRoutes } from 'auth/utils/routes'
import { getProjectId } from 'fe/core/routing'

export const routes = {
  ...authRoutes, // auth route
  listProjects: '/',
  // Project Home routes
  createServers: '/:pid/servers/new',
  envGroupList: '/:pid/env',
  envGroupView: '/:pid/env/view',
  eventsList: '/:pid/events',
  // Services
  servicesList: '/:pid/services',
  toServicesList: (projectId: number) => `/${projectId}/services`,
  newService: '/:pid/service/new',
  serviceDetails: '/:pid/service/:id',
  toServiceDetails: (id: string) => `/:pid/service/${id}`,
  serviceMetrics: '/:pid/service/:id/metrics',
  toServiceMetrics: (id: string) => `/:pid/service/${id}/metrics`,
  serviceLogs: '/:pid/service/:id/logs',
  toServiceLogs: (id: string) => `/:pid/service/${id}/logs`,
  serviceEnvVars: '/:pid/service/:id/env',
  toServiceEnvVars: (id: string) => `/:pid/service/${id}/env`,
  serviceSettings: '/:pid/service/:id/settings',
  toServiceSettings: (id: string) => `/:pid/service/${id}/settings`,
  // Load Balancer
  loadBalancers: `/:pid/lb`,
  newLoadBalancer: `/:pid/lb/new`,
  // settings
  billing: '/:pid/settings/billing',
  // Git Accounts
  gitAccounts: '/:pid/git',
  gitOauthRedirect: '/:pid/git/redirect/:gitProvider',
  toGitOauthRedirect: (id: number) => `/${getProjectId()}/git/redirect/${id}`,
  gitOauthCallback: '/git/callback',
  githubAppInstall: '/git/install',
  // Users & Teams
  usersList: '/:pid/settings/user',
  newUser: '/:pid/settings/user/new',
  teamsList: '/:pid/settings/team',
  newTeam: '/:pid/settings/team/new',
  addUserToTeam: '/:pid/settings/team/add',
  // Domains
  domains: '/:pid/settings/domains',
  newDomain: '/:pid/settings/domains/new',
  domainDetails: '/:pid/settings/domains/:id',
  toDomainDetails: (id: number) => `/:pid/settings/domains/${id}`,
  newSubDomain: '/:pid/settings/domains/:id/new',
  toNewSubDomain: (id: string) => `/:pid/settings/domains/${id}/new`,
  // Environments
  environmentList: '/:pid/environments',
  environmentCreate: '/:pid/environment/new',
  environmentView: '/:pid/environment/:id',
  toEnvironmentDetail: (id: number) => `/:pid/environment/${id}`,
  // Registries
  registryList: '/:pid/registries',
  registryCreate: '/:pid/registry/new',
  registryView: '/:pid/registry/:id',
  toRegistryDetail: (id: number) => `/:pid/registry/${id}`,
  // Projects
  createProject: `/project/new/create`,
  configureCluster: `/project/new/configure`,
  deleteProject: `/:pid/destroy`,
  toDeleteProject: (projectId: number) => `/${projectId}/destroy`,
  completeCluster: `/project/new/complete`
}
