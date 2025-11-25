// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/shared/helpers'
import { routes } from 'app/shared/route-paths'
import { InferType, s } from 'fe/core/form'
import { QueryFunctionContext } from 'fe/core/react-query'
import { get } from 'fe/core/request'
import { navigate } from 'fe/core/routing'
import { InternalError } from 'fe/core/utils'
import { ConfigureCluster } from '../configure-project'

export interface ProjectDetails {
  name: string
  cloud: number
  region: number
  status: number
}

const awsCred = s.object({
  accessKey: s.string(),
  secretKey: s.string()
})

export const cloudCredentials = s.object({
  aws: awsCred.optional()
})

export type CloudCredentials = InferType<typeof cloudCredentials>

export interface Project {
  id: number
  name: string
  status: number
  description: string | undefined
}

export function clusterRequest(params: ConfigureCluster): any {
  return {
    region: params.region,
    cred: getCloudCred(params.cloud, params),
    ...getCloudParam(params.cloud, params)
  }
}

export function getCloudParam(cloud: number, params: ConfigureCluster): any {
  if (cloud == 1) return params.cloudDetails?.aws
  throw new Error('unknown cloud')
}

export function getCloudCred(cloud: number, params: ConfigureCluster): any {
  if (cloud == 1) return params.aws
  throw new Error('unknown cloud')
}

export async function getProject({ queryKey }: QueryFunctionContext) {
  try {
    // don't return get() response directly, as catch block won't be called and error handling will not work
    const response = await get<ProjectDetails>(`${apiUrl}/p/${queryKey[1] as string}/project/one`)
    return response
  } catch (error) {
    // If project is not found, navigate user to all projects list page
    if (error instanceof InternalError && error.status == 404) return navigate(routes.listProjects)
    throw error
  }
}
