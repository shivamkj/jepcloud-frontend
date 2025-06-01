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
  // settings
  billing: '/settings/billing',
  team: '/settings/team',
  domains: '/settings/domains',
  domainDetails: '/settings/domains/:id',
  toDomainDetails: (id: string) => `/settings/domains/${id}`,
  listRepo: '/repo',
  providersList: '/providers',
  environmentList: '/environments',
  environmentCreate: '/environments/new',
  environmentView: '/environment/:id',
  toEnvironmentDetail: (id: string) => `/environment/${id}`,
  // service listing and creation
  provisionDb: '/db/new',
  // auth route
  login: '/auth',
}
