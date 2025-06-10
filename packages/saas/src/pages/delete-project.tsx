// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useLogout } from 'auth/helpers'
import { confirmDelete } from 'core/components/confirm-delete'
import { queryClient, RenderQueryPage } from 'core/react-query'
import { deletes, post } from 'core/request'
import { navigate, Navigate, useLocation } from 'core/routing'
import { toast } from 'core/toast-manager'
import { ErrorMessage, parseError } from 'core/utils'
import { useEffect, useState } from 'react'
import { Header } from 'shared/components/header'
import { LogViewer } from 'shared/components/log-viewer'
import { Button } from 'ui/basic/button'
import { Card } from 'ui/basic/card'
import { useForm } from 'ui/form'
import { AlertDanger } from 'ui/notify/alert'
import { cloudCredentials, CloudCredentials, CredentialsForm } from '../components/cloud-cred'
import { allProjectsKey, getProject } from '../components/query'
import { getCloudParam } from '../components/utils'
import { apiUrl } from '../utils/helpers'

export default function DeleteProject() {
  const { state: projectId }: { state: number | undefined } = useLocation()
  if (projectId == null) return <Navigate to="/" replace />

  const queryResult = getProject(projectId)
  const status = queryResult.data?.status

  const formCtx = useForm<CloudCredentials>(cloudCredentials)
  const [showLogs, setShowLogs] = useState(false)
  const [error, setError] = useState<ErrorMessage | undefined>(undefined)

  async function deleteProject() {
    await deletes(`${apiUrl}/project/${projectId}`)
    toast.success('Project Deleted')
    navigate('/', { replace: true })
    queryClient.removeQueries({ queryKey: allProjectsKey })
  }

  function deletePopup() {
    confirmDelete(deleteProject, queryResult.data!.name, 'Project')
  }

  useEffect(() => {
    if (status != null && status < 3) deletePopup()
  }, [status])

  async function handleCredSubmit(data: CloudCredentials) {
    setError(undefined)
    const cloud = queryResult.data!.cloud
    await post(`${apiUrl}/project/${projectId}/destroy`, getCloudParam(cloud, data))
    setShowLogs(true)
  }

  function onClose(e: MessageEvent) {
    const data = e.data as string
    if (data == 'success') {
      navigate('/', { replace: true })
      toast.success('Successfully deleted')
      queryClient.removeQueries({ queryKey: allProjectsKey })
    } else if (data.startsWith('error')) {
      const errorMessage = data.substring(6) // extract error message by removing error=
      setError(parseError(errorMessage))
      setShowLogs(false)
      formCtx.hooks.reset()
    }
  }

  return (
    <>
      <Header useLogout={useLogout} />

      <div className="flex items-center justify-center p-4">
        <Card className="w-full max-w-4xl p-8 text-center">
          <h4 className="text-xl">Delete Project</h4>

          <RenderQueryPage
            result={queryResult}
            render={({ status, cloud }) => (
              <>
                {status > 2 && (
                  <CredentialsForm
                    formCtx={formCtx}
                    handleSubmit={handleCredSubmit}
                    cloud={cloud}
                    submitTitle={error == null ? 'Start Deletion' : 'Try again'}
                  />
                )}

                {showLogs && (
                  <LogViewer endpoint={`${apiUrl}/sse/project/${projectId}-delete/logs`} onClose={onClose} hideClear />
                )}

                {status < 3 && (
                  <Button variant="destructive" onClick={deletePopup} className="my-4">
                    {error == null ? 'Delete Resource' : 'Try again'}
                  </Button>
                )}

                {error != null && <AlertDanger title={error.message} description={error.description} />}
              </>
            )}
          />
        </Card>
      </div>
    </>
  )
}
