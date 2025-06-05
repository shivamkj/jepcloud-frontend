// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { queryClient, RenderQueryPage, useMutation, useQuery } from 'core/react-query'
import { useParams } from 'core/routing'
import { EnvironmentForm } from './utils/environment-form'
import { environmentKey, fetchEnvironment, updateEnvironment } from './utils/query'
import { EnvDetail, EnvListing } from './utils/schema'

export function ViewEnvironmentPage() {
  const { id } = useParams<{ id: string }>()

  const queryResult = useQuery({ queryKey: environmentKey(id), queryFn: () => fetchEnvironment(id), enabled: !!id })

  const updateMutation = useMutation({
    mutationFn: (data: EnvDetail) => updateEnvironment(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: environmentKey(id) }),
  })

  return (
    <RenderQueryPage<EnvListing | undefined>
      result={queryResult}
      render={(env) => {
        return (
          <EnvironmentForm
            environment={env}
            onSubmit={updateMutation.mutateAsync as unknown as (data: EnvDetail) => Promise<void>}
            // Reset any pending changes
            onCancel={() => updateMutation.reset()}
          />
        )
      }}
    />
  )
}
