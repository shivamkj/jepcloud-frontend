// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl, getProjectDetails } from 'app/shared/helpers'
import { allServices } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { queryClient, QueryFunctionContext } from 'fe/core/react-query'
import { deletes, get } from 'fe/core/request'
import { getProjectId, navigate } from 'fe/core/routing'

export interface ServiceDetails {
  name: string
  instanceIds: number[]
}

export async function getServiceDetails({ queryKey }: QueryFunctionContext): Promise<ServiceDetails> {
  const url = `${apiUrl}/p/${queryKey[0] as string}/app/details/${queryKey[2] as string}`
  return get<ServiceDetails>(url)
}

export async function deleteApplication(appId: string) {
  const projectData = getProjectDetails()
  await deletes(`${apiUrl}/p/${getProjectId()}/app/${appId}?cloud=${projectData.cloud}`)
  await queryClient.invalidateQueries({ queryKey: allServices() })
  navigate(routes.servicesList)
}
