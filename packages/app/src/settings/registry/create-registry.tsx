// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/shared/helpers'
import { queryKeys } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { queryClient } from 'core/react-query'
import { post } from 'core/request'
import { navigate } from 'core/routing'
import { RegistryForm } from './utils/manage-registry'
import { RegistryDetails } from './utils/schema'

export function CreateRegistryPage() {
  async function onCreateRegistry(data: RegistryDetails) {
    await post<number>(`${apiUrl}/cr`, data)
    await queryClient.invalidateQueries({ queryKey: queryKeys.registry.list.queryKey })
    navigate(routes.registryList)
  }

  return <RegistryForm isNew={true} onSubmit={onCreateRegistry} />
}
