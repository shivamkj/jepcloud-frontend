// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { InferType, s } from 'core/form'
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
