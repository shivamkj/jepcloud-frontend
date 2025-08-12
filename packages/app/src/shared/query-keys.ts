// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { fetchEnvironmentVariables } from 'app/env-vars/utils/mutli-env-manage'
import { fetchEnvVariableGroups } from 'app/env-vars/utils/query'
import { fetchEvents } from 'app/events/utils/query'
import { LbList } from 'app/lb/utils/types'
import { ProjectDetails } from 'app/projects/components/query'
import { fetchInstanceTypes, searchInstances } from 'app/service/instance-selector/query'
import { EnvOptions } from 'app/service/utils/options'
import { fetchServices } from 'app/service/utils/service'
import { DomainList } from 'app/settings/domains/utils/query'
import { DomainDetails, DomainListing } from 'app/settings/domains/utils/types'
import { EnvListing } from 'app/settings/environement/utils/schema'
import { RegistryDetails, RegistryListing } from 'app/settings/registry/utils/schema'
import { getTeams } from 'app/settings/teams/utils/query'
import { getUsers } from 'app/settings/users/utils/query'
import { UserDetails } from 'auth/auth'
import { authUrl } from 'auth/utils/helpers'
import { get } from 'core/request'
import { getRegions } from './data/regions'
import { apiUrl } from './helpers'

export const queryKeys = {
  env: {
    list: { queryKey: ['environment'], queryFn: () => get<EnvListing[]>(`${apiUrl}/env`) },
    select: { queryKey: ['environment', 'select'], queryObjects: get<EnvOptions[]>(`${apiUrl}/s-env`) },
    details: (id: number) => ({ queryKey: ['environment', id], queryFn: () => get<EnvListing>(`${apiUrl}/env/${id}`) })
  },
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
    detail: (id: number) => ({
      queryKey: ['project', id.toString()],
      queryFn: () => get<ProjectDetails>(`${apiUrl}/project/one`)
    })
  },
  services: {
    list: (category: string, searchQuery: string) => ({
      queryKey: ['services', category, searchQuery],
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
    select: (cloud: number) => ({ queryKey: ['cloud', 'region', cloud], queryFn: getRegions })
  },
  teams: {
    list: { queryKey: ['teams'], queryFn: getTeams }
  },
  users: {
    list: { queryKey: ['users'], queryFn: getUsers },
    self: { queryKey: ['user'], queryFn: () => get<UserDetails>(`${authUrl}/auth/user`) }
  }
} as const
