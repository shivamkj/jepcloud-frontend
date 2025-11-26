// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Header } from '@/shared/header'
import { apiUrl } from '@/shared/helpers'
import { allProjects, project } from '@/shared/query-keys'
import { routes } from '@/shared/route-paths'
import { useLogout } from 'auth/hooks'
import { confirmDelete } from 'core/components/confirm-delete'
import { queryClient } from 'core/react-query'
import { deletes } from 'core/request'
import { getProjectId, navigate } from 'core/routing'
import { Navigate } from 'core/routing/components'
import { toast } from 'core/toast-manager'
import { Button } from 'ui/basic/button'
import { Card } from 'ui/basic/card'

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
