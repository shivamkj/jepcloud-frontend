// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/shared/route-paths'
import { navigate } from 'fe/core/routing'
import { Card } from 'fe/ui/basic/card'
import { ServiceListView } from './query'

interface Props {
  service: ServiceListView
}

export function ServiceCard({ service }: Props) {
  return (
    <Card
      className="cursor-pointer overflow-hidden p-4 transition-shadow duration-300 hover:shadow-md"
      onClick={(_) => navigate(routes.toServiceDetails(service.id))}>
      <div className="mb-2 flex flex-row items-center justify-between gap-1.5">
        <div className="flex items-center">
          <div className="bg-primary-700 mr-2 rounded-md p-2">{service.icon}</div>
          <div>
            <h3 className="line-clamp-2 text-lg font-medium">{service.name}</h3>
            <p className="text-sm text-gray-500">{service.label}</p>
          </div>
        </div>
        <div className="flex items-center">
          <div className={`size-2 rounded-full ${service.statusColor} mr-2`}></div>
          <span className="text-sm capitalize">{service.statusName}</span>
        </div>
      </div>
    </Card>
  )
}
