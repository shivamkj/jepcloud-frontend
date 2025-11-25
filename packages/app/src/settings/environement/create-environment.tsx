// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/shared/helpers'
import { envList } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { queryClient } from 'fe/core/react-query'
import { post } from 'fe/core/request'
import { getProjectId, navigate } from 'fe/core/routing'
import { EnvironmentForm } from './utils/environment-form'
import { EnvDetail } from './utils/schema'

async function onCreateFormSubmit(data: EnvDetail) {
  const pid = getProjectId()
  await post<number>(`${apiUrl}/p/${pid}/env`, data)
  await queryClient.invalidateQueries({ queryKey: envList() })
  navigate(routes.environmentList)
}

export function CreateEnvironmentPage() {
  return <EnvironmentForm isNew={true} onSubmit={onCreateFormSubmit} />
}
