// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { oAuthSyncEvent } from 'app/shared/helpers'
import { addSyncListener, removeSyncListener } from 'core/broadcast-channel'
import { Zap } from 'icons/lucide-react'
import { RrTrash } from 'icons/rr/fi-rr-trash'
import { useEffect } from 'react'
import { Badge } from 'ui/basic/badge'
import { Button } from 'ui/basic/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from 'ui/basic/card'
import { Table } from 'ui/basic/table'
import { GitProviderCard } from './utils/git-provider-card'
import { gitOptions } from './utils/schema'

export default function ListRegistriesPage() {
  const gitAccounts = Array(6).fill(null)

  useEffect(() => {
    function OAuthCallback() {
      console.log('OAuth Flow completed')
    }
    addSyncListener(oAuthSyncEvent, OAuthCallback)
    return () => removeSyncListener(oAuthSyncEvent, OAuthCallback)
  }, [])

  return (
    <div className="container mx-auto px-4 py-8">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center space-x-2">
          <Zap className="size-5 text-yellow-500" />
          <span>Available Git Providers</span>
        </CardTitle>
        <CardDescription>Connect to your favorite Git platforms with OAuth authentication</CardDescription>
      </CardHeader>

      <div className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {gitOptions.map((provider) => (
          <GitProviderCard key={provider.id} {...provider} />
        ))}
      </div>

      <Card>
        <CardHeader title="Git Accounts" />
        <CardContent>
          <Table>
            <thead>
              <tr>
                <th>Account</th>
                <th>Type</th>
                <th>Provider</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {gitAccounts.map((_, index) => (
                <tr key={index}>
                  <td className="font-medium">
                    <div>
                      <div className="font-medium">ACME Corp</div>
                      <div className="text-sm">admin@acme.com</div>
                    </div>
                  </td>
                  <td>Personal</td>
                  <td>Github</td>
                  <td>
                    <Badge>active</Badge>
                  </td>
                  <td className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => console.log('TODO: delete')}>
                      <RrTrash className="size-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
