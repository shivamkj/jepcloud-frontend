// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/shared/helpers'
import { queryClient, RenderQueryPage, useQuery } from 'core/react-query'
import { get, put } from 'core/request'
import { useParams } from 'core/routing'
import { RegistryForm } from './utils/manage-registry'
import { allRegistryKey, RegistryDetails, registryKey } from './utils/schema'

export function ViewRegistryPage() {
  const params = useParams<{ id: string }>()
  const id = parseInt(params.id)

  const queryResult = useQuery({ queryKey: registryKey(id), queryFn: () => get<RegistryDetails>(`${apiUrl}/cr/${id}`) })

  async function onUpdate(data: RegistryDetails) {
    await put<undefined>(`${apiUrl}/cr`, { id, ...data })
    await queryClient.invalidateQueries({ queryKey: allRegistryKey })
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
