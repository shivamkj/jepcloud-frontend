// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/shared/route-paths'
import { queryClient, useMutation } from 'core/react-query'
import { navigate } from 'core/routing'
import { EnvironmentForm } from './utils/environment-form'
import { allEnvironmentKey, createEnvironment } from './utils/query'
import { EnvDetail } from './utils/schema'

export function CreateEnvironmentPage() {
  const mutation = useMutation({
    mutationFn: (data: EnvDetail) => createEnvironment(data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: allEnvironmentKey })
      navigate(routes.environmentList)
    },
  })

  return (
    <EnvironmentForm isNew={true} onSubmit={mutation.mutateAsync as unknown as (data: EnvDetail) => Promise<void>} />
  )
}
