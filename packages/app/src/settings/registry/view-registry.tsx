// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/shared/helpers'
import { getRegistry } from 'app/shared/query-func'
import { registry } from 'app/shared/query-keys'
import { queryClient, RenderQueryPage, useQuery } from 'fe/core/react-query'
import { put } from 'fe/core/request'
import { getProjectId, useParams } from 'fe/core/routing'
import { RegistryForm } from './utils/manage-registry'
import { RegistryDetails } from './utils/schema'

export function ViewRegistryPage() {
  const params = useParams<{ id: string }>()
  const id = parseInt(params.id)

  const queryResult = useQuery({ queryKey: registry(id), queryFn: getRegistry })

  async function onUpdate(data: RegistryDetails) {
    await put<undefined>(`${apiUrl}/p/${getProjectId()}/cr`, { id, ...data })
    await queryClient.invalidateQueries({ queryKey: registry(id) })
  }

  return (
    <RenderQueryPage<RegistryDetails | undefined>
      result={queryResult}
      render={(registry) => {
        return <RegistryForm registry={registry} onSubmit={onUpdate} />
      }}
    />
  )
}
