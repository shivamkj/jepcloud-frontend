// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { formatDistanceToNow } from 'core/lib'
import { Calendar, Clock, RefreshCw, Shield } from 'icons/lucide-react'
import { Button } from 'ui/basic/button'
import { Subdomain } from './types'

interface Props {
  subdomain: Subdomain
  expandedSubdomain: string | undefined
  toggleExpand: (id: string) => void
}

export function SubdomainCard({ subdomain, expandedSubdomain, toggleExpand }: Props) {
  return (
    <div key={subdomain.id} className="overflow-hidden rounded-lg border">
      <div className="flex cursor-pointer items-center justify-between p-4" onClick={() => toggleExpand(subdomain.id)}>
        <h3 className="font-medium">{subdomain.name}</h3>
        <div className="text-sm text-gray-800">View Details</div>
      </div>

      {expandedSubdomain === subdomain.id && (
        <div className="border-t p-4">
          <div className="space-y-4">
            <div className="flex justify-between">
              <div className="flex items-center">
                <Shield className="mr-2 size-5" />
                <h4 className="font-medium">SSL Certificate Details</h4>
              </div>

              <Button size="sm" variant="outline" className="mr-2">
                <RefreshCw className="mr-2 size-4" />
                Renew Certificate
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className="mb-1">Issuer</p>
                <p>{subdomain.issuer == 1 ? "Let's Encrypt" : 'Unknown'}</p>
              </div>
              <div>
                <p className="mb-1">Issued At</p>
                <div className="flex items-center">
                  <Calendar className="mr-1 size-4" />
                  <span>{new Date(new Date(subdomain.issued * 1000)).toLocaleDateString()}</span>
                </div>
              </div>
              <div>
                <p className="mb-1">Expires</p>
                <div className="flex items-center">
                  <Clock className="mr-1 size-4" />
                  <span>{formatDistanceToNow(new Date(subdomain.expires * 1000), { addSuffix: true })}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
