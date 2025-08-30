// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/shared/helpers'
import { getEnvDetails } from 'app/shared/query-func'
import { envDetails } from 'app/shared/query-keys'
import { queryClient, RenderQueryPage, useQuery } from 'core/react-query'
import { put } from 'core/request'
import { useParams } from 'core/routing'
import { EnvironmentForm } from './utils/environment-form'
import { EnvDetail, EnvListing } from './utils/schema'

export function ViewEnvironmentPage() {
  const params = useParams<{ id: string; pid: number }>()
  const id = parseInt(params.id)

  const query = useQuery({ queryKey: envDetails(params.pid, id), queryFn: getEnvDetails })

  async function onUpdateFormSubmit(data: EnvDetail) {
    await put(`${apiUrl}/p/${params.pid}/env/${id}`, data)
    await queryClient.invalidateQueries({ queryKey: envDetails(params.pid, id) })
  }

  return (
    <RenderQueryPage<EnvListing | undefined>
      result={query}
      render={(env) => {
        return <EnvironmentForm environment={env} onSubmit={onUpdateFormSubmit} />
      }}
    />
  )
}
