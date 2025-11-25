// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { confirmDelete } from 'fe/core/components/confirm-delete'
import { formatDistanceToNow } from 'fe/core/lib'
import { Calendar, Clock, RefreshCw, Shield } from 'fe/icons/lucide-react'
import { RrTrash } from 'fe/icons/rr/fi-rr-trash'
import { Button } from 'fe/ui/basic/button'
import { deleteSubDomain } from './query'
import { Subdomain } from './types'

interface Props {
  subdomain: Subdomain
  expandedSubdomain: number | undefined
  toggleExpand: (id: number) => void
}

export function SubdomainCard({ subdomain, expandedSubdomain, toggleExpand }: Props) {
  return (
    <div key={subdomain.id} className="overflow-hidden rounded-lg border">
      <div className="flex cursor-pointer items-center justify-between p-4" onClick={() => toggleExpand(subdomain.id)}>
        <h3 className="font-medium">{subdomain.name}</h3>
        <div className="space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => confirmDelete(() => deleteSubDomain(subdomain.id), 'SubDomain')}>
            <RrTrash className="size-4" />
          </Button>
          <span className="text-sm text-gray-800"> View Details</span>
        </div>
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
