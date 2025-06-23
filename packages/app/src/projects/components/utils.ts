// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/shared/route-paths'
import { updateListItem } from 'core/react-query'
import { navigate } from 'core/routing'
import { ConfigureCluster } from '../configure-project'
import { projectKey } from './query'

export interface Project {
  id: number
  name: string
  status: number
  description: string | undefined
}

export function projectSetupRoute(status: number): string {
  switch (status) {
    case 1:
      return routes.configureCluster
    case 3:
      return routes.completeCluster
    default:
      throw new Error('invalid step while rendering onboarding')
  }
}

export function clusterRequest(params: ConfigureCluster): any {
  return {
    cloud: params.cloud,
    region: params.region,
    key: params.key,
    cred: getCloudCred(params.cloud, params),
    ...getCloudParam(params.cloud, params),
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

export async function nextStep(id: number, status: number) {
  await updateListItem<Project>(projectKey(id), (prev) => ({ ...prev!, status: status }))
  navigate(projectSetupRoute(status), { replace: true, state: id })
}
