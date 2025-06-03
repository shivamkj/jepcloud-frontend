// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ApplicationLayout } from 'app/components/application-layout'
import CI from 'app/pages/ci/list'
import { CreateEnvironmentPage } from 'app/pages/settings/environement/create-environment'
import { ListEnvironmentsPage } from 'app/pages/settings/environement/list-environments'
import { ViewEnvironmentPage } from 'app/pages/settings/environement/view-environment'
import ProvidersList from 'app/pages/settings/providers/list'
import { CreateRegistryPage } from 'app/pages/settings/registry/create-registry'
import { ListRegistriesPage } from 'app/pages/settings/registry/list-registry'
import { ViewRegistryPage } from 'app/pages/settings/registry/view-registry'
import { ProvisionDB } from 'app/pages/db/provision-db'
import Monitoring from 'app/pages/monitoring/list'
import ServicesList from 'app/pages/services/listing'
import { settingsWrapper, settingsWrapperMd } from 'app/pages/settings'
import { Route, RouteObject } from 'core/routing/route-utils'
import { mainSidebarMenus } from './menu'
import { routes } from './route-paths'

const homeWrapper = <ApplicationLayout menuList={mainSidebarMenus} />

export const allRoutes: RouteObject[] = [
  Route(routes.servicesList, <ServicesList />, 'Services', homeWrapper),
  // Onboarding Pages
  Route(routes.verify, () => import('app/pages/onboarding/verify-identity'), 'Verification'),
  Route(routes.createAccount, () => import('app/pages/onboarding/account-details'), 'Create Account'),
  // Services
  // Monitoring
  Route(routes.monitoringHome, <Monitoring />, 'Monitoring', homeWrapper),
  // CI/CD
  Route(routes.ciHome, <CI />, 'CI', homeWrapper),
  // Settings
  Route(routes.team, () => import('app/pages/settings/team'), 'Team', settingsWrapper),
  Route(routes.billing, () => import('app/pages/settings/billing'), 'Billing', settingsWrapper),
  Route(routes.domains, () => import('app/pages/settings/domains/domains-list'), 'Domains', settingsWrapper),
  Route(routes.domainDetails, () => import('app/pages/settings/domains/domain-details'), 'Details', settingsWrapper),
  Route(routes.providersList, <ProvidersList />, 'Providers', settingsWrapper),
  // Environments
  Route(routes.environmentList, <ListEnvironmentsPage />, 'Environments', settingsWrapper),
  Route(routes.environmentCreate, <CreateEnvironmentPage />, 'New Environment', settingsWrapper),
  Route(routes.environmentView, <ViewEnvironmentPage />, 'Environment', settingsWrapper),
  // Registries
  Route(routes.registryList, <ListRegistriesPage />, 'Registries', settingsWrapper),
  Route(routes.registryCreate, <CreateRegistryPage />, 'New Registry', settingsWrapperMd),
  Route(routes.registryView, <ViewRegistryPage />, 'Registry', settingsWrapperMd),
  // Databases
  Route(routes.provisionDb, <ProvisionDB />, 'Environment', settingsWrapper),
  // Server Routes
  Route(routes.createServers, () => import('app/pages/services/create-new-server'), 'New Server', homeWrapper),
  Route('*', () => import('core/404-page'), 'Not Found'),
]

// Add test path only during development to easily test react & tailwind components in isolation
if (import.meta.env.DEV) {
  const { TestPage } = await import('ai-gen-test/page')
  allRoutes.push(Route('/test', <TestPage />, 'Test', null, { isPublic: true }))
}
