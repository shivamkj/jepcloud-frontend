// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import {
  AlertCircle,
  ArrowUpCircle,
  CheckCircle2,
  Clock,
  Server,
  Settings,
  Shield,
  XCircle
} from 'fe/icons/lucide-react'
import { Badge } from 'fe/ui/basic/badge'
import { Card } from 'fe/ui/basic/card'
import { clsx } from 'fe/ui/utils'
import { EventCategory, EventStatus, EventType } from './query'

interface Props {
  event: EventType
  showBadges?: boolean
}

export function EventCard({ event, showBadges }: Props) {
  return (
    <Card className={clsx('border-l-4', getStatusColor(event.status))}>
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4">
            <div className="mt-0.5">{getStatusIcon(event.status)}</div>
            <div>
              <div className="font-medium">{event.title}</div>
              <div className="mt-1 text-sm">{event.description}</div>
              {showBadges && (
                <div className="mt-2 flex items-center space-x-2">
                  <Badge variant="outline" className="flex items-center space-x-1">
                    {getCategoryIcon(event.category)}
                    <span>{event.category}</span>
                  </Badge>

                  {event.service && (
                    <Badge variant="secondary" className="text-xs">
                      {event.service}
                    </Badge>
                  )}

                  {event.environment && (
                    <Badge variant="outline" className="text-xs">
                      {event.environment}
                    </Badge>
                  )}
                </div>
              )}
            </div>
          </div>
          <div className="text-xs">{new Date(event.timestamp).toLocaleString()}</div>
        </div>
      </div>
    </Card>
  )
}

function getStatusIcon(status: EventStatus) {
  switch (status) {
    case 'success':
      return <CheckCircle2 className="size-5 text-green-500" />
    case 'failed':
      return <XCircle className="size-5 text-red-500" />
    case 'in_progress':
      return <Clock className="text-primary-500 size-5" />
    case 'warning':
      return <AlertCircle className="size-5 text-orange-500" />
    default:
      return <ArrowUpCircle className="size-5 text-gray-500" />
  }
}

function getCategoryIcon(category: EventCategory) {
  switch (category) {
    case 'deployment':
      return <Server className="size-4" />
    case 'config':
      return <Settings className="size-4" />
    case 'security':
      return <Shield className="size-4" />
    default:
      return <ArrowUpCircle className="size-4" />
  }
}

function getStatusColor(status: EventStatus) {
  switch (status) {
    case 'success':
      return 'bg-green-50 border-green-200'
    case 'failed':
      return 'bg-red-50 border-red-200'
    case 'in_progress':
      return 'bg-blue-50 border-blue-200'
    case 'warning':
      return 'bg-amber-50 border-amber-200'
    default:
      return 'bg-gray-50 border-gray-200'
  }
}
