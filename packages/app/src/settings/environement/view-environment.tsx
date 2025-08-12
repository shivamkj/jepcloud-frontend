// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/shared/helpers'
import { queryKeys } from 'app/shared/query-keys'
import { queryClient, RenderQueryPage, useQuery } from 'core/react-query'
import { put } from 'core/request'
import { useParams } from 'core/routing'
import { EnvironmentForm } from './utils/environment-form'
import { EnvDetail, EnvListing } from './utils/schema'

export function ViewEnvironmentPage() {
  const params = useParams<{ id: string }>()
  const id = parseInt(params.id)

  const queryResult = useQuery(queryKeys.env.details(id))

  async function onUpdateFormSubmit(data: EnvDetail) {
    await put(`${apiUrl}/env/${id}`, data)
    await queryClient.invalidateQueries({ queryKey: queryKeys.env.details(id).queryKey })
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
