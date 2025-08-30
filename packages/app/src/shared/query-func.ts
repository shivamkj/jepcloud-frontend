// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

/* eslint-disable @typescript-eslint/restrict-template-expressions */

import { LbList } from 'app/lb/utils/query'
import { Project, ProjectDetails } from 'app/projects/components/utils'
import { Instance } from 'app/service/instance-selector'
import { DomainList } from 'app/settings/domains/utils/query'
import { DomainDetails, DomainListing } from 'app/settings/domains/utils/types'
import { EnvListing } from 'app/settings/environement/utils/schema'
import { RegistryDetails, RegistryListing } from 'app/settings/registry/utils/schema'
import { mockUsers } from 'app/settings/teams/utils/mock-data'
import { User } from 'app/settings/teams/utils/query'
import { QueryFunctionContext } from 'core/react-query'
import { get } from 'core/request'
import { getProjectId, navigate } from 'core/routing'
import { InternalError, wait } from 'core/utils'
import { CloudRegion } from './data/providers'
import { apiUrl } from './helpers'
import { routes } from './route-paths'

// ******* Environments *******
export function getEnvList(_: QueryFunctionContext) {
  return get<EnvListing[]>(`${apiUrl}/p/${getProjectId()}/env`)
}
export function getEnvDetails({ queryKey }: QueryFunctionContext) {
  return get<EnvListing>(`${apiUrl}/p/${getProjectId()}/env/${queryKey[1]}`)
}

// ******* Users *******
export async function getUsersList(_: QueryFunctionContext): Promise<User[]> {
  await wait(500)
  return [...mockUsers]
}

// ******* Projects *******
export function getAllProjects(_: QueryFunctionContext) {
  return get<Project[]>(`${apiUrl}/m/project`)
}
export async function getProject(_: QueryFunctionContext) {
  try {
    // don't return get() response directly, as catch block won't be called and error handling will not work
    const response = await get<ProjectDetails>(`${apiUrl}/p/${getProjectId()}/project/one`)
    return response
  } catch (error) {
    // If project is not found, navigate user to all projects list page
    if (error instanceof InternalError && error.status == 404) return navigate(routes.listProjects)
    throw error
  }
}

// ******* Regions *******
export async function getRegions({ queryKey }: QueryFunctionContext) {
  return await get<CloudRegion[]>(`${apiUrl}/cloud/region/${queryKey[2] as number}`)
}

// ******* Cloud Instances *******
export async function getInstanceList({ queryKey }: QueryFunctionContext): Promise<Instance[]> {
  return get<Instance[]>(`${apiUrl}/p/${getProjectId()}/cloud/instances/${queryKey[0]}/${queryKey[1]}/${queryKey[2]}`)
}
export async function getInstanceListAdv({ queryKey }: QueryFunctionContext): Promise<Instance[] | null> {
  const searchQuery = queryKey[2] as string | undefined
  if (searchQuery == undefined || searchQuery == '' || searchQuery.length < 2) {
    return []
  }
  const url = `${apiUrl}/p/${getProjectId()}/cloud/s-instances/${queryKey[0]}/${queryKey[1]}/${searchQuery}`
  return get<Instance[] | null>(url)
}

// ******* Container Registry *******
export function getRegistryList(_: QueryFunctionContext) {
  return get<RegistryListing[]>(`${apiUrl}/p/${getProjectId()}/cr`)
}
export function getRegistry({ queryKey }: QueryFunctionContext) {
  return get<RegistryDetails>(`${apiUrl}/p/${getProjectId()}/cr/${queryKey[0]}`)
}

// ******* Load Balancer *******
export function getLBList(_: QueryFunctionContext) {
  return get<LbList[]>(`${apiUrl}/p/${getProjectId()}/lb`)
}

// ******* Domains *******
export function getDomainsList(_: QueryFunctionContext) {
  return get<DomainListing[]>(`${apiUrl}/p/${getProjectId()}/domain`)
}
export function getDomainDetails({ queryKey }: QueryFunctionContext) {
  return get<DomainDetails>(`${apiUrl}/p/${getProjectId()}/domain/${queryKey[3]}`)
}
export function getSelectDomain(_: QueryFunctionContext) {
  return get<DomainList[]>(`${apiUrl}p/${getProjectId()}/domain/select`)
}
