// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { getProjectId } from 'core/routing'

// ******* Environments & Env Vars Group,  *******
export function envList() {
  return ['environment', 'list', getProjectId()]
}
export function envDetails(id: number) {
  return ['environment', id]
}
export function envVarGroupList() {
  return ['env-var-g', getProjectId()]
}
export function envVarGroup(id: number) {
  return ['env-var-g', getProjectId(), id]
}

// ******* Users & Teams *******
export const selfUser = ['user']
export function usersList() {
  return ['users', 'list', getProjectId()]
}
export function teamList() {
  return ['teams', getProjectId()]
}

// ******* Projects *******
export const allProjects = ['project']
export function project(id: number) {
  return ['project', id.toString()]
}

// ******* Cloud Regions *******
export function regions(cloud: number) {
  return ['cloud', 'region', cloud]
}

// ******* Cloud Instances *******
export function instanceList(cloud: number, region: number, category: string) {
  return ['instanceTypes', cloud, region, category]
}
export function instanceListAdv(cloud: number, region: number, searchQuery: string) {
  return ['advancedInstanceTypes', cloud, region, searchQuery]
}

// ******* External Connections: Container Registry, Git Accounts *******
export function registryList() {
  return ['registry', 'list', getProjectId()]
}
export function registry(id: number) {
  return ['registry', id]
}
export function gitAccountList() {
  return [getProjectId(), 'git']
}

// ******* Services *******
export function services() {
  return ['services', getProjectId()]
}
export function servicesList(type: number, searchQuery: string) {
  return ['services', getProjectId(), type, searchQuery]
}
export function servicesMetrics() {
  return ['metrics', getProjectId()]
}
export function servicesMetricsHistory(timeRange: string) {
  return ['historical-metrics', getProjectId(), timeRange]
}

// ******* Load Balancer *******
export function lbList() {
  return ['lb', getProjectId()]
}
export function lbOne(id: number) {
  return ['lb', getProjectId(), id]
}
export function lbMetrics(id: number, timeRange: string) {
  return ['lb-metrics', id, timeRange]
}

// ******* Domains *******
export function domainsList() {
  return ['domain', getProjectId()]
}
export function domainDetails(id: string) {
  return ['domain', getProjectId(), 'details', id]
}
export function selectDomain() {
  return ['domain', getProjectId(), 'select', getProjectId()]
}

// ******* Events *******
export function eventsList() {
  return [getProjectId(), 'events']
}
