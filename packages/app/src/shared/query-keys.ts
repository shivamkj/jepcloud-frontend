// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { fetchEnvironmentVariables, fetchEnvVariableGroups } from 'app/env-vars/utils/query'
import { fetchEvents } from 'app/events/utils/query'
import { LbList } from 'app/lb/utils/query'
import { getProject } from 'app/projects/components/query'
import { fetchInstanceTypes, searchInstances } from 'app/service/instance-selector/query'
import { fetchServices } from 'app/service/utils/query'
import { DomainList } from 'app/settings/domains/utils/query'
import { DomainDetails, DomainListing } from 'app/settings/domains/utils/types'
import { RegistryDetails, RegistryListing } from 'app/settings/registry/utils/schema'
import { getTeams } from 'app/settings/teams/utils/query'
import { get } from 'core/request'
import { getProjectId } from 'core/routing'
import { getRegions } from './data/regions'
import { apiUrl } from './helpers'

// ******* Environments *******
export function envList() {
  return [getProjectId(), 'environment']
}
export function envDetails(id: number) {
  return [getProjectId(), 'environment', id]
}

// ******* Users *******
export function selfUser() {
  return ['user']
}
export function usersList() {
  return [getProjectId(), 'users']
}

export const queryKeys = {
  envVars: {
    list: (projectId: string) => ({
      queryKey: ['env-variables', projectId],
      queryFn: () => fetchEnvironmentVariables(projectId)
    })
  },
  lb: {
    list: { queryKey: ['lb'], queryFn: () => get<LbList[]>(`${apiUrl}/lb`) }
  },
  envVarGroups: {
    list: { queryKey: ['envVariableGroups'] as const, queryFn: fetchEnvVariableGroups }
  },
  events: {
    list: { queryKey: ['events'] as const, queryFn: fetchEvents }
  },
  project: {
    detail: (id: number) => ({ queryKey: ['project', id.toString()], queryFn: getProject })
  },
  services: {
    all: { queryKey: ['services'] },
    list: (type: number, searchQuery: string) => ({
      queryKey: ['services', type, searchQuery],
      queryFn: fetchServices
    })
  },
  domain: {
    list: { queryKey: ['domain'], queryFn: () => get<DomainListing[]>(`${apiUrl}/domain`) },
    select: {
      queryKey: ['domain', 'select'],
      queryFn: () => get<DomainList[]>(`${apiUrl}/domain/select`)
    },
    details: (id: string) => ({
      queryKey: ['domain', 'cert', id],
      queryFn: () => get<DomainDetails>(`${apiUrl}/domain/${id}`)
    })
  },
  registry: {
    list: { queryKey: ['registry'], queryFn: () => get<RegistryListing[]>(`${apiUrl}/cr`) },
    details: (id: number) => ({ queryKey: ['registry', id], queryFn: () => get<RegistryDetails>(`${apiUrl}/cr/${id}`) })
  },
  instances: {
    list: (category: string, cloud: number, region: number) => ({
      queryKey: ['instanceTypes', category],
      queryFn: () => fetchInstanceTypes(cloud, region, category)
    }),
    listAdv: (cloud: number, region: number, searchQuery: string) => ({
      queryKey: ['advancedInstanceTypes', cloud, searchQuery],
      queryFn: () => searchInstances(cloud, region, searchQuery)
    })
  },
  regions: {
    list: (cloud: number) => ({ queryKey: ['cloud', 'region', cloud], queryFn: getRegions })
  },
  teams: {
    list: { queryKey: ['teams'], queryFn: getTeams }
  }
} as const
