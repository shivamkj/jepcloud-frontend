// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { queryClient, RenderQueryPage, useQuery } from 'core/react-query'
import { useParams } from 'core/routing'
import { EnvironmentForm } from './utils/environment-form'
import { allEnvironmentKey, environmentKey, fetchEnvironment, updateEnvironment } from './utils/query'
import { EnvDetail, EnvListing } from './utils/schema'

export function ViewEnvironmentPage() {
  const params = useParams<{ id: string }>()
  const id = parseInt(params.id)

  const queryResult = useQuery({ queryKey: environmentKey(id), queryFn: () => fetchEnvironment(id), enabled: !!id })

  async function onUpdateFormSubmit(data: EnvDetail) {
    await updateEnvironment(id, data)
    await queryClient.invalidateQueries({ queryKey: allEnvironmentKey })
  }

  return (
    <RenderQueryPage<EnvListing | undefined>
      result={queryResult}
      render={(env) => {
        return <EnvironmentForm environment={env} onSubmit={onUpdateFormSubmit} />
      }}
    />
  )
}
