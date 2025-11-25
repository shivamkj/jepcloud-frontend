// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Header } from 'app/shared/header'
import { apiUrl } from 'app/shared/helpers'
import { allProjects, project } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { useLogout } from 'auth/hooks'
import { confirmDelete } from 'fe/core/components/confirm-delete'
import { queryClient } from 'fe/core/react-query'
import { deletes } from 'fe/core/request'
import { getProjectId, navigate } from 'fe/core/routing'
import { Navigate } from 'fe/core/routing/components'
import { toast } from 'fe/core/toast-manager'
import { Button } from 'fe/ui/basic/button'
import { Card } from 'fe/ui/basic/card'

export default function DeleteProject() {
  const projectId = getProjectId()
  if (projectId == 0) return <Navigate to={routes.listProjects} replace />

  async function deleteProject() {
    await deletes(`${apiUrl}/p/${projectId}/destroy`)
    toast.success('Project Deleted')
    navigate(routes.listProjects, { replace: true })
    queryClient.removeQueries({ queryKey: project(projectId) })
    await queryClient.invalidateQueries({ queryKey: allProjects })
  }

  return (
    <>
      <Header useLogout={useLogout} />

      <div className="flex items-center justify-center p-4">
        <Card className="w-full max-w-4xl p-8 text-center">
          <h4 className="text-xl">Delete Project</h4>

          <Button variant="destructive" onClick={() => confirmDelete(deleteProject, 'Project')} className="my-4">
            Delete Resource
          </Button>
        </Card>
      </div>
    </>
  )
}
