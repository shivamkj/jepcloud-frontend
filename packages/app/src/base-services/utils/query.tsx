// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { serviceStatus, serviceType } from 'app/shared/enums'
import { apiUrl } from 'app/shared/helpers'
import { QueryFunctionContext } from 'fe/core/react-query'
import { get } from 'fe/core/request'
import { Clock, Server } from 'fe/icons/lucide-react'

export interface Application {
  id: string
  name: string
  type: 'web' | 'api' | 'worker' | 'cron'
  source: 'github' | 'container_registry'
  status: 'running' | 'deploying' | 'stopped' | 'failed'
  branch?: string
  repository?: string
  containerImage?: string
  publicUrl?: string
  privateUrl?: string
  lastDeployedAt: string
  environment: string
}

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

function getServiceInfo(type: number) {
  switch (type) {
    case serviceType.application:
      return { label: 'Backend Application', icon: <Clock className="text-gray-10 size-5" /> }
    case serviceType.staticSite:
      return { label: 'Static Site', icon: <Clock className="text-gray-10 size-5" /> }
    case serviceType.postgresSQL:
      return { label: 'PostgresSQL DB', icon: <Clock className="text-gray-10 size-5" /> }
    case serviceType.inMemory:
      return { label: 'InMemory DB', icon: <Clock className="text-gray-10 size-5" /> }
    default:
      return { label: 'Service', icon: <Server className="text-gray-10 size-5" /> }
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
