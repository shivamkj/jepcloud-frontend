// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

export const onboardingInitial = '/onboarding'
export const authInitial = '/auth'

export const routes = {
  projects: '/',
  // auth
  login: `${authInitial}/login`,
  signup: `${authInitial}/signup`,
  enter2FA: `${authInitial}/2fa`,
  emailSent: `${authInitial}/email-sent`,
  emailVerify: `${authInitial}/email-verify`,
  oAuthRedirect: `${authInitial}/oauth/redirect`,
  // onboarding
  createAccount: `${onboardingInitial}/create-account`,
  verify: `${onboardingInitial}/verify`,
  setup2FA: `${onboardingInitial}/setup-2fa`,
  // project
  createProject: `/project/new/create`,
  deleteProject: `/project/new/delete`,
  setupCluster: `/project/new/setup`,
  configureCluster: `/project/new/configure`,
  completeCluster: `/project/new/complete`,
  // Homepage routes
  listServers: '/servers',
  createServers: '/servers/new',
  servicesList: '/services',
  appsList: '/apps',
  monitoringHome: '/monitoring',
  ciHome: '/ci',
  // config
  listRepo: '/repo',
  providersList: '/providers',
  environmentList: '/environments',
  environmentCreate: '/environments/new',
  environmentView: '/environment/:id',
  toEnvironmentDetail: (id: string) => `/environment/${id}`,
}
