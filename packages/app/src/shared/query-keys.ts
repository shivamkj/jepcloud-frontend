// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

/* eslint-disable func-style */

import { getProjectId } from 'fe/core/routing'

// ******* Environments & Env Vars Group,  *******
export const envList = () => [getProjectId(), 'environment', 'list']
export const envDetails = (id: number) => [getProjectId(), 'environment', id]
export const envVarGroupList = () => [getProjectId(), 'env-var-g']
export const envVarGroup = (id: number) => [getProjectId(), 'env-var-g', id]

// ******* Users & Teams *******
export const selfUser = ['user']
export const usersList = () => [getProjectId(), 'users', 'list']
export const teamList = () => [getProjectId(), 'teams']

// ******* Projects *******
export const allProjects = ['project']
export const project = (id: number) => ['project', id]

// ******* Cloud Instances & Regions *******
export const regions = (cloud: number) => ['cloud', 'region', cloud]
export function instanceList(cloud: number, region: number, category: string) {
  return ['instanceTypes', cloud, region, category]
}
export function instanceListAdv(cloud: number, region: number, searchQuery: string) {
  return ['advancedInstanceTypes', cloud, region, searchQuery]
}

// ******* External Connections: Container Registry, Git Accounts *******
export const registryList = () => [getProjectId(), 'registry', 'list']
export const registry = (id: number) => [getProjectId(), 'registry', id]
export const gitAccountList = () => [getProjectId(), 'git']

// ******* Services *******
export const allServices = () => [getProjectId(), 'services'] // key only used for clearing cache
export const serviceDetails = (id: string) => [getProjectId(), 'service', id]
export const servicesList = (type: number, searchQuery: string) => [getProjectId(), 'services', type, searchQuery]
export const servicesMetrics = () => [getProjectId(), 'metrics']
export const servicesMetricsHistory = (timeRange: string) => [getProjectId(), 'historical-metrics', timeRange]

// ******* Load Balancer *******
export const lbList = () => [getProjectId(), 'lb']
export const lbOne = (id: number) => [getProjectId(), 'lb', id]
export const lbMetrics = (id: number, timeRange: string) => [getProjectId(), 'lb-metrics', id, timeRange]

// ******* Domains *******
export const domainsList = () => [getProjectId(), 'domain']
export const domainDetails = (id: string) => [getProjectId(), 'domain-details', id]
export const selectDomain = () => [getProjectId(), 'domain', 'select']

// ******* Events *******
export const eventsList = () => [getProjectId(), 'events']
