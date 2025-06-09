// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useForm } from 'core/form'
import { RenderQueryPage } from 'core/react-query'
import { post } from 'core/request'
import { Navigate, useLocation } from 'core/routing'
import { toast } from 'core/toast-manager'
import { ErrorMessage, parseError } from 'core/utils'
import { useEffect, useState } from 'react'
import { LogViewer } from 'shared/components/log-viewer'
import { AlertDanger } from 'ui/notify/alert'
import { cloudCredentials, CloudCredentials, CredentialsForm } from '../components/cloud-cred'
import { getProject } from '../components/query'
import { ProjectShell } from '../components/shell'
import { getCloudParam, nextStep } from '../components/utils'
import { apiUrl } from '../utils/helpers'

export default function SetupCluster() {
  const { state: projectId }: { state: number | undefined } = useLocation()
  if (projectId == null) return <Navigate to="/" replace />

  const formCtx = useForm<CloudCredentials>(cloudCredentials)
  const [showLogs, setShowLogs] = useState(false)
  const [error, setError] = useState<ErrorMessage | undefined>(undefined)

  const queryResult = getProject(projectId)
  const status = queryResult.data?.status

  useEffect(() => {
    if (status == 3) setShowLogs(true)
  }, [status])

  async function handleSubmit(data: CloudCredentials) {
    setError(undefined)
    await post(`${apiUrl}/project/${projectId}/setup`, getCloudParam(queryResult.data!.cloud, data))
    setShowLogs(true)
  }

  async function onClose(e: MessageEvent) {
    const data = e.data as string
    if (data == 'success') {
      await nextStep(projectId!, 4)
      toast.success('Provisioning completed')
    } else if (data.startsWith('error')) {
      const errorMessage = data.substring(6) // extract error message by removing error=
      setError(parseError(errorMessage))
      setShowLogs(false)
      formCtx.hooks.reset()
    }
  }

  return (
    <ProjectShell title="Setup Cluster" step={3} maxWidth={1000}>
      <RenderQueryPage
        result={queryResult}
        render={({ status, cloud }) => (
          <>
            {(status == 2 || error != null) && (
              <CredentialsForm
                formCtx={formCtx}
                handleSubmit={handleSubmit}
                cloud={cloud}
                submitTitle={error != null ? 'Try Again' : 'Start Setup'}
              />
            )}

            {error != null && <AlertDanger title={error.message} description={error.description} className="mb-4" />}

            {showLogs && <LogViewer endpoint={`${apiUrl}/sse/project/${projectId}/logs`} onClose={onClose} hideClear />}
          </>
        )}
      />
    </ProjectShell>
  )
}
