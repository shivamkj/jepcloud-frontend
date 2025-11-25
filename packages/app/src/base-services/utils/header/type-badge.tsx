// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Clock, Cog, Globe, Server } from 'fe/icons/lucide-react'

interface TypeBadgeProps {
  type: 'web' | 'api' | 'worker' | 'cron'
}

const typeConfig = {
  web: {
    label: 'Web Application',
    icon: Globe,
    className: 'bg-blue-50 text-blue-700'
  },
  api: {
    label: 'API Service',
    icon: Server,
    className: 'bg-purple-50 text-purple-700'
  },
  worker: {
    label: 'Background Worker',
    icon: Cog,
    className: 'bg-orange-50 text-orange-700'
  },
  cron: {
    label: 'Scheduled Job',
    icon: Clock,
    className: 'bg-teal-50 text-teal-700'
  }
}

export function TypeBadge({ type }: TypeBadgeProps) {
  const config = typeConfig[type]
  const Icon = config.icon

  return (
    <div className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1">
      <Icon className="size-4" />
      <span className="text-sm font-medium">{config.label}</span>
    </div>
  )
}
