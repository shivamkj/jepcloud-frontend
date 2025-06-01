// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { formatDistanceToNow } from 'core/lib'
import { Calendar, Clock, Globe } from 'icons/lucide-react'
import { Badge } from 'ui/core/badge'
import { Card } from 'ui/core/card'
import { Domain } from './domain'

interface Props {
  domain: Domain
}

export function DomainHeader({ domain }: Props) {
  const expiresIn = formatDistanceToNow(new Date(domain.expiresAt), { addSuffix: true })

  return (
    <Card className="p-6">
      <div className="flex flex-row items-center justify-between">
        <div className="mb-4 flex items-center md:mb-0">
          <div className="mr-4 rounded-full p-3">
            <Globe className="size-8" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold">{domain.name}</h1>
            <div className="text-sm">
              Registered with {domain.registrar}
              <Badge variant={domain.status === 'active' ? 'default' : 'outline'} className="ml-2">
                {domain.status}
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex flex-row gap-8">
          <div className="flex items-center">
            <Calendar className="mr-2 size-4" />
            <span className="mr-1">Created:</span>
            <span>{new Date(domain.createdAt).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center">
            <Clock className="mr-2 size-4" />
            <span className="mr-1">Expires:</span>
            <span className={expiresIn.includes('ago') ? 'text-red-500' : ''}>{expiresIn}</span>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default DomainHeader
