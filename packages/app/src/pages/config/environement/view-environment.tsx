// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { queryClient, RenderQueryPage, useMutation, useQuery } from 'core/react-query'
import { navigate, useParams } from 'core/routing'
import { Button } from 'ui/core/button'
import { EnvDetail, EnvironmentDetail } from './components/environment-detail'
import { Environment, environmentKey, fetchEnvironment, updateEnvironment } from './components/query'

export function ViewEnvironmentPage() {
  const { id } = useParams<{ id: string }>()

  const queryResult = useQuery({ queryKey: environmentKey(id), queryFn: () => fetchEnvironment(id), enabled: !!id })

  const updateMutation = useMutation({
    mutationFn: (data: EnvDetail) => updateEnvironment(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: environmentKey(id) }),
  })

  async function handleSubmit(data: EnvDetail) {
    await updateMutation.mutateAsync(data)
  }

  return (
    <RenderQueryPage<Environment | undefined>
      result={queryResult}
      render={(env) => {
        if (!env) {
          return (
            <div className="container mx-auto px-4 py-8">
              <div className="text-center">
                <p className="mb-4">Environment not found</p>
                <Button onClick={() => navigate(-1)}>Back to Environments</Button>
              </div>
            </div>
          )
        }

        return (
          <EnvironmentDetail
            environment={env}
            isReadOnly={false} // Allows toggling between view and edit modes
            onSubmit={handleSubmit}
            onCancel={() => {
              // Reset any pending changes
              updateMutation.reset()
            }}
          />
        )
      }}
    />
  )
}
