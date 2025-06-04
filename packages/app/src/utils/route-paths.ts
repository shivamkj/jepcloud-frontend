// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

export const onboardingInitial = '/onboarding'

export const routes = {
  servicesList: '/',
  // onboarding
  createAccount: `${onboardingInitial}/create-account`,
  verify: `${onboardingInitial}/verify`,
  // Homepage routes
  createServers: '/servers/new',
  monitoringHome: '/monitoring',
  ciHome: '/ci',
  // Services
  newBackend: '/backend/new',
  // settings
  billing: '/settings/billing',
  team: '/settings/team',
  domains: '/settings/domains',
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
  // service listing and creation
  provisionDb: '/db/new',
  // auth route
  login: '/auth',
}
