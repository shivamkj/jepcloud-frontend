// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { formatDistanceToNow } from 'fe/core/lib'
import { Calendar } from 'fe/icons/lucide-react'
import { Badge } from 'fe/ui/basic/badge'
import { Application } from '../query'
import { SourceBadge } from './source-badge'
import { TypeBadge } from './type-badge'
import { UrlDisplay } from './url-display'

interface ApplicationHeaderProps {
  application: Application
}

export function ApplicationHeader({ application }: ApplicationHeaderProps) {
  return (
    <div className="bg-gray-10 border-b border-gray-200">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          {/* Top Row: Name, Type, Status */}
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-semibold text-gray-900">{application.name}</h1>
                <Badge variant={appStatusToN[application.status]}>{application.status}</Badge>
              </div>
              <div className="flex items-center gap-4">
                <TypeBadge type={application.type} />
                <div className="flex items-center gap-1.5 text-sm text-gray-500">
                  <Calendar className="size-4" />
                  <span>
                    Last deployed{' '}
                    {formatDistanceToNow(new Date(application.lastDeployedAt), {
                      addSuffix: true
                    })}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Source Information */}
          <div>
            <SourceBadge
              source={application.source}
              repository={application.repository}
              containerImage={application.containerImage}
              branch={application.branch}
            />
          </div>

          {/* URLs Section */}
          <div className="grid grid-cols-1 gap-4 border-t border-gray-100 pt-4 md:grid-cols-2">
            {application.publicUrl && <UrlDisplay label="Public URL" url={application.publicUrl} isPublic />}
            {application.privateUrl && <UrlDisplay label="Private URL" url={application.privateUrl} />}
          </div>
        </div>
      </div>
    </div>
  )
}

const appStatusToN: Record<string, any> = {
  running: 'success',
  deploying: 'secondary',
  stopped: 'warning',
  failed: 'destructive'
}
