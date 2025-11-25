// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { LogViewer } from 'app/monitering/log-viewer'
import { apiUrl } from 'app/shared/helpers'
import { getProjectId, useParams } from 'fe/core/routing'

export default function Logs() {
  const params = useParams<{ id: string }>()
  return <LogViewer endpoint={apiUrl + `/p/${getProjectId()}/app/logs/${params.id}`} />
}
