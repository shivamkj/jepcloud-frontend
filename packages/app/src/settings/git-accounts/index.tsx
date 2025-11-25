// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl, oAuthSyncEvent } from 'app/shared/helpers'
import { getGitAccountList } from 'app/shared/query-func'
import { gitAccountList } from 'app/shared/query-keys'
import { addSyncListener, removeSyncListener } from 'fe/core/broadcast-channel'
import { confirmDelete } from 'fe/core/components/confirm-delete'
import { queryClient, RenderQueryPage, useQuery } from 'fe/core/react-query'
import { deletes } from 'fe/core/request'
import { getProjectId } from 'fe/core/routing'
import { Zap } from 'fe/icons/lucide-react'
import { RrTrash } from 'fe/icons/rr/fi-rr-trash'
import { Badge } from 'fe/ui/basic/badge'
import { Button } from 'fe/ui/basic/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from 'fe/ui/basic/card'
import { Table } from 'fe/ui/basic/table'
import { useEffect } from 'react'
import { GitProviderCard } from './utils/git-provider-card'
import { gitOptions, gitProviderNames } from './utils/schema'

export default function ListRegistriesPage() {
  const query = useQuery({ queryKey: gitAccountList(), queryFn: getGitAccountList })

  useEffect(() => {
    function OAuthCallback() {
      void queryClient.invalidateQueries({ queryKey: gitAccountList() })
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

      <RenderQueryPage
        result={query}
        render={(gitAccounts) => (
          <Card>
            <CardHeader title="Git Accounts" />
            <CardContent>
              <Table>
                <thead>
                  <tr>
                    <th>Account</th>
                    <th>Git Provider</th>
                    <th>Status</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {gitAccounts.map((git, index) => (
                    <tr key={index}>
                      <td className="font-medium">{git.accountName}</td>
                      <td>{gitProviderNames[git.providerId]}</td>
                      <td>
                        {git.expired ? (
                          <Badge variant="destructive">expired</Badge>
                        ) : (
                          <Badge variant="success">active</Badge>
                        )}
                      </td>
                      <td className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => confirmDelete(async () => deleteGitAccount(git.id), 'Git Account')}>
                          <RrTrash className="size-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </CardContent>
          </Card>
        )}
      />
    </div>
  )
}

async function deleteGitAccount(id: number) {
  await deletes(`${apiUrl}/p/${getProjectId()}/git/${id}`)
  await queryClient.invalidateQueries({ queryKey: gitAccountList() })
}
