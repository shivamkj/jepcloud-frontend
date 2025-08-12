// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/shared/helpers'
import { queryKeys } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { queryClient } from 'core/react-query'
import { post } from 'core/request'
import { navigate } from 'core/routing'
import { EnvironmentForm } from './utils/environment-form'
import { EnvDetail } from './utils/schema'

async function onCreateFormSubmit(data: EnvDetail) {
  await post<number>(`${apiUrl}/env`, data)
  await queryClient.invalidateQueries({ queryKey: queryKeys.env.list.queryKey })
  navigate(routes.environmentList)
}

export function CreateEnvironmentPage() {
  return <EnvironmentForm isNew={true} onSubmit={onCreateFormSubmit} />
}
