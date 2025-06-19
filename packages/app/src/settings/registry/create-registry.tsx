// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/shared/route-paths'
import { queryClient, useMutation } from 'core/react-query'
import { navigate } from 'core/routing'
import { RegistryForm } from './utils/manage-registry'
import { allRegistryKey, createRegistry } from './utils/query'
import { RegistryDetails } from './utils/schema'

export function CreateRegistryPage() {
  const mutation = useMutation({
    mutationFn: (data: RegistryDetails) => createRegistry(data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: allRegistryKey })
      navigate(routes.registryList)
    },
  })

  return (
    <RegistryForm isNew={true} onSubmit={mutation.mutateAsync as unknown as (data: RegistryDetails) => Promise<void>} />
  )
}
