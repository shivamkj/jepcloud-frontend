// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/utils/route-paths'
import { queryClient, useMutation } from 'core/react-query'
import { navigate } from 'core/routing'
import { EnvironmentDetail } from './components/environment-detail'
import { allEnvironmentKey, createEnvironment } from './components/query'
import { EnvDetail } from './components/schema'

export function CreateEnvironmentPage() {
  const mutation = useMutation({
    mutationFn: (data: EnvDetail) => createEnvironment(data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: allEnvironmentKey })
      navigate(routes.environmentList)
    },
  })

  async function handleSubmit(data: EnvDetail) {
    await mutation.mutateAsync(data)
  }

  return <EnvironmentDetail isNew={true} onSubmit={handleSubmit} />
}
