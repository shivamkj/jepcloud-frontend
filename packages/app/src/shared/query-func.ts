// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

/* eslint-disable @typescript-eslint/restrict-template-expressions */

import { mockEvents } from 'app/events/utils/query'
import { LbList } from 'app/lb/utils/types'
import { Project } from 'app/projects/components/utils'
import { Instance } from 'app/service/instance-selector'
import { DomainList } from 'app/settings/domains/utils/query'
import { DomainDetails, DomainListing } from 'app/settings/domains/utils/types'
import { EnvListing } from 'app/settings/environement/utils/schema'
import { GitAccountsList } from 'app/settings/git-accounts/utils/schema'
import { RegistryDetails, RegistryListing } from 'app/settings/registry/utils/schema'
import { mockTeams, mockUsers } from 'app/settings/teams/utils/mock-data'
import { TeamListing, User } from 'app/settings/teams/utils/query'
import { QueryFunctionContext } from 'fe/core/react-query'
import { get } from 'fe/core/request'
import { wait } from 'fe/core/utils'
import { CloudRegion } from './data/providers'
import { apiUrl } from './helpers'

// ******* Environments *******
export function getEnvList({ queryKey }: QueryFunctionContext) {
  return get<EnvListing[]>(`${apiUrl}/p/${queryKey[0]}/env`)
}
export function getEnvDetails({ queryKey }: QueryFunctionContext) {
  return get<EnvListing>(`${apiUrl}/p/${queryKey[0]}/env/${queryKey[2]}`)
}

// ******* Users & Teams *******
export async function getUsersList(_: QueryFunctionContext): Promise<User[]> {
  await wait(500)
  return [...mockUsers]
}
export async function getTeamList(_: QueryFunctionContext): Promise<TeamListing[]> {
  await wait(500)
  return mockTeams.map((r) => ({ ...r, membersCount: r.members.length }))
}

// ******* Projects *******
export function getAllProjects(_: QueryFunctionContext) {
  return get<Project[]>(`${apiUrl}/m/project`)
}
export { getProject } from '../projects/components/utils'

// ******* Regions *******
export async function getRegions({ queryKey }: QueryFunctionContext) {
  return await get<CloudRegion[]>(`${apiUrl}/m/cloud/region/${queryKey[2] as number}`)
}

// ******* Cloud Instances *******
export async function getInstanceList({ queryKey }: QueryFunctionContext): Promise<Instance[]> {
  return get<Instance[]>(`${apiUrl}/m/cloud/instances/${queryKey[1]}/${queryKey[2]}/${queryKey[3]}`)
}
export async function getInstanceListAdv({ queryKey }: QueryFunctionContext): Promise<Instance[] | null> {
  const searchQuery = queryKey[3] as string | undefined
  if (searchQuery == undefined || searchQuery == '' || searchQuery.length < 2) {
    return []
  }
  const url = `${apiUrl}/m/cloud/s-instances/${queryKey[1]}/${queryKey[2]}/${searchQuery}`
  return get<Instance[] | null>(url)
}

// ******* External Connections: Container Registry, Git Accounts *******
export function getRegistryList({ queryKey }: QueryFunctionContext) {
  return get<RegistryListing[]>(`${apiUrl}/p/${queryKey[0]}/cr`)
}
export function getRegistry({ queryKey }: QueryFunctionContext) {
  return get<RegistryDetails>(`${apiUrl}/p/${queryKey[0]}/cr/${queryKey[2]}`)
}
export function getGitAccountList({ queryKey }: QueryFunctionContext) {
  return get<GitAccountsList[]>(`${apiUrl}/p/${queryKey[0]}/git/accounts`)
}

// ******* Services *******
export { getServicesList } from '../base-services/utils/query'

// ******* Load Balancer *******
export function getLBList({ queryKey }: QueryFunctionContext) {
  return get<LbList[]>(`${apiUrl}/p/${queryKey[0]}/lb`)
}

// ******* Domains *******
export function getDomainsList({ queryKey }: QueryFunctionContext) {
  return get<DomainListing[]>(`${apiUrl}/p/${queryKey[0]}/domain`)
}
export function getDomainDetails({ queryKey }: QueryFunctionContext) {
  return get<DomainDetails>(`${apiUrl}/p/${queryKey[0]}/domain/${queryKey[2]}`)
}
export function getSelectDomain({ queryKey }: QueryFunctionContext) {
  return get<DomainList[]>(`${apiUrl}/p/${queryKey[0]}/domain/select`)
}

// ******* Events *******
export async function getEventsList(_: QueryFunctionContext) {
  await wait(500)
  return mockEvents
}
