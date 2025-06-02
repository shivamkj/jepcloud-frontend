// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/utils/route-paths'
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

  async function handleSubmit(data: RegistryDetails) {
    await mutation.mutateAsync(data)
  }

  return <RegistryForm isNew={true} onSubmit={handleSubmit} />
}
