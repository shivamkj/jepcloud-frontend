// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Clock, Database, Globe, Server } from 'icons/lucide-react'
import { Badge } from 'ui/core/badge'
import { Card } from 'ui/core/card'
import { Service, ServiceCategory, ServiceStatus } from './service'

interface Props {
  service: Service
}

export function ServiceCard({ service }: Props) {
  return (
    <Card className="cursor-pointer overflow-hidden p-4 transition-shadow duration-300 hover:shadow-md">
      <div className="mb-2 flex flex-row items-center justify-between gap-1.5">
        <div className="flex items-center">
          <div className="mr-2 rounded-md bg-primary-700 p-2">{getCategoryIcon(service.category)}</div>
          <div>
            <h3 className="line-clamp-2 text-lg font-medium">{service.name}</h3>
            <p className="text-sm text-gray-500">{getCategoryLabel(service.category)}</p>
          </div>
        </div>
        <div className="flex items-center">
          <div className={`size-2 rounded-full ${getStatusColor(service.status)} mr-2`}></div>
          <span className="text-sm capitalize">{service.status}</span>
        </div>
      </div>

      <p className="mb-2 line-clamp-2 text-sm text-gray-500">{service.description}</p>
      <div className="flex flex-wrap gap-2">
        {service.tags.map((tag) => (
          <Badge key={tag} variant="secondary" className="text-xs">
            {tag}
          </Badge>
        ))}
      </div>
    </Card>
  )
}

function getCategoryIcon(category: ServiceCategory) {
  switch (category) {
    case 'database':
      return <Database className="size-5 text-gray-10" />
    case 'backend':
      return <Server className="size-5 text-gray-10" />
    case 'static':
      return <Globe className="size-5 text-gray-10" />
    case 'cron':
      return <Clock className="size-5 text-gray-10" />
    default:
      return <Server className="size-5 text-gray-10" />
  }
}

function getCategoryLabel(category: ServiceCategory) {
  switch (category) {
    case 'database':
      return 'Database'
    case 'backend':
      return 'Backend Service'
    case 'static':
      return 'Static Site'
    case 'cron':
      return 'Background Job'
    default:
      return 'Service'
  }
}

function getStatusColor(status: ServiceStatus) {
  switch (status) {
    case 'running':
      return 'bg-green-500'
    case 'stopped':
      return 'bg-red-500'
    case 'deploying':
      return 'bg-yellow-500'
    default:
      return 'bg-gray-500'
  }
}
