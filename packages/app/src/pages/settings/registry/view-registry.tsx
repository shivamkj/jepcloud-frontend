// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { queryClient, RenderQueryPage, useMutation, useQuery } from 'core/react-query'
import { navigate, useParams } from 'core/routing'
import { Button } from 'ui/core/button'
import { RegistryForm } from './utils/manage-registry'
import { fetchRegistry, registryKey, updateRegistry } from './utils/query'
import { RegistryDetails } from './utils/schema'

export function ViewRegistryPage() {
  const { id } = useParams<{ id: string }>()

  const queryResult = useQuery({ queryKey: registryKey(id), queryFn: () => fetchRegistry(id), enabled: !!id })

  const updateMutation = useMutation({
    mutationFn: (data: RegistryDetails) => updateRegistry(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: registryKey(id) }),
  })

  async function handleSubmit(data: RegistryDetails) {
    await updateMutation.mutateAsync(data)
  }

  return (
    <RenderQueryPage<RegistryDetails | undefined>
      result={queryResult}
      render={(registry) => {
        if (!registry) {
          return (
            <div className="text-center">
              <p className="mb-4">Registry not found</p>
              <Button onClick={() => navigate(-1)}>Go Back</Button>
            </div>
          )
        }

        return (
          <RegistryForm
            registry={registry}
            onSubmit={handleSubmit}
            // Reset any pending changes
            onCancel={() => updateMutation.reset()}
          />
        )
      }}
    />
  )
}
