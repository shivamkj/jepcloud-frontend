// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Header } from 'app/shared/header'
import { apiUrl } from 'app/shared/helpers'
import { getProject } from 'app/shared/query-func'
import { allProjects, project } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { useLogout } from 'auth/hooks'
import { confirmDelete } from 'core/components/confirm-delete'
import { queryClient, RenderQueryPage, useQuery } from 'core/react-query'
import { deletes } from 'core/request'
import { navigate, useLocation } from 'core/routing'
import { Navigate } from 'core/routing/components'
import { toast } from 'core/toast-manager'
import { ErrorMessage } from 'core/utils'
import { useEffect, useState } from 'react'
import { Button } from 'ui/basic/button'
import { Card } from 'ui/basic/card'
import { AlertDanger } from 'ui/notify/alert'

export default function DeleteProject() {
  const { state: projectId }: { state: number | undefined } = useLocation()
  if (projectId == null) return <Navigate to={routes.listProjects} replace />

  const query = useQuery({ queryKey: project(projectId), queryFn: getProject, staleTime: 0 })
  const status = query.data?.status

  const [error] = useState<ErrorMessage | undefined>(undefined)

  async function deleteProject() {
    await deletes(`${apiUrl}/m/project/${projectId}`)
    toast.success('Project Deleted')
    navigate('/', { replace: true })
    queryClient.removeQueries({ queryKey: allProjects })
  }

  function deletePopup() {
    confirmDelete(deleteProject, 'Project')
  }

  useEffect(() => {
    if (status != null && status < 3) deletePopup()
  }, [status])

  return (
    <>
      <Header useLogout={useLogout} />

      <div className="flex items-center justify-center p-4">
        <Card className="w-full max-w-4xl p-8 text-center">
          <h4 className="text-xl">Delete Project</h4>

          <RenderQueryPage
            result={query}
            render={(project) => (
              <>
                <div>TODO DELETE</div>

                {(project?.status ?? 0) < 3 && (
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
