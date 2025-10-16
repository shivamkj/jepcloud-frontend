// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { serviceStatus, serviceType } from 'app/shared/enums'
import { apiUrl, getProjectDetails } from 'app/shared/helpers'
import { allServices } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { queryClient, QueryFunctionContext } from 'core/react-query'
import { deletes, get } from 'core/request'
import { getProjectId, navigate } from 'core/routing'
import { Clock, Server } from 'icons/lucide-react'

export interface ServiceListing {
  id: string
  name: string
  type: number
  status: number
}

export interface ServiceListView extends ServiceListing {
  label: string
  icon: React.JSX.Element
  statusColor: string
  statusName: string
}

export interface ServiceDetails {
  name: string
  instanceIds: number[]
}

export async function getServicesList({ queryKey }: QueryFunctionContext): Promise<ServiceListView[]> {
  // const activeCategory = ctx.queryKey[1] as number
  // const searchQuery = ctx.queryKey[2] as string
  const services = await get<ServiceListing[] | null>(`${apiUrl}/p/${queryKey[0] as string}/services`)
  if (services == null) return []
  return services.map((s) => {
    const { icon, label } = getServiceInfo(s.type)
    const { color, name } = getStatusColor(s.status)
    return { ...s, label, icon, statusColor: color, statusName: name }
  })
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

function getServiceInfo(type: number) {
  switch (type) {
    case serviceType.application:
      return { label: 'Backend Application', icon: <Clock className="size-5 text-gray-10" /> }
    case serviceType.staticSite:
      return { label: 'Static Site', icon: <Clock className="size-5 text-gray-10" /> }
    case serviceType.postgresSQL:
      return { label: 'PostgresSQL DB', icon: <Clock className="size-5 text-gray-10" /> }
    case serviceType.inMemory:
      return { label: 'InMemory DB', icon: <Clock className="size-5 text-gray-10" /> }
    default:
      return { label: 'Service', icon: <Server className="size-5 text-gray-10" /> }
  }
}

function getStatusColor(status: number) {
  switch (status) {
    case serviceStatus.running:
      return { name: 'Running', color: 'bg-green-500' }
    case serviceStatus.stopped:
      return { name: 'Stopped', color: 'bg-orange-400' }
    case serviceStatus.down:
      return { name: 'Down', color: 'bg-red-500' }
    case serviceStatus.deploying:
      return { name: 'Deploying', color: 'bg-yellow-500' }
    default:
      return { name: 'Unknown', color: 'bg-gray-500' }
  }
}
