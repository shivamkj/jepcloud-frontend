// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ConfigureCluster } from '../configure-project'

export interface Project {
  id: number
  name: string
  status: number
  description: string | undefined
}

export function clusterRequest(params: ConfigureCluster): any {
  return {
    region: params.region,
    key: params.key,
    cred: getCloudCred(params.cloud, params),
    ...getCloudParam(params.cloud, params),
  }
}

export function getCloudParam(cloud: number, params: ConfigureCluster): any {
  if (cloud == 1) return params.cloudDetails.aws
  throw new Error('unknown cloud')
}

export function getCloudCred(cloud: number, params: ConfigureCluster): any {
  if (cloud == 1) return params.aws
  throw new Error('unknown cloud')
}
