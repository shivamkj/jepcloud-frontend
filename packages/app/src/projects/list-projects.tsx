// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Header } from 'app/shared/header'
import { apiUrl } from 'app/shared/helpers'
import { routes } from 'app/shared/route-paths'
import { useLogout } from 'auth/hooks'
import { RenderQueryPage, useQuery } from 'core/react-query'
import { get } from 'core/request'
import { navigate } from 'core/routing'
import { RrPencil } from 'icons/rr/fi-rr-pencil'
import { RrPlus } from 'icons/rr/fi-rr-plus'
import { RrSettings } from 'icons/rr/fi-rr-settings'
import { RrTrash } from 'icons/rr/fi-rr-trash'
import { Button } from 'ui/basic/button'
import { Card } from 'ui/basic/card'
import { DropdownMenu, MenuContent, MenuItem, MenuTrigger } from 'ui/interactive/menu'
import { StatusPage } from 'ui/notify/status-page'
import { allProjectsKey } from './components/query'
import { type Project } from './components/utils'

function ProjectsList() {
  const queryResult = useQuery<Project[]>({
    queryKey: allProjectsKey,
    queryFn: () => get<Project[]>(`${apiUrl}/project`),
  })

  return (
    <>
      <Header useLogout={useLogout} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-medium text-gray-900">PROJECTS</h1>
          <Button variant="ghost" onClick={() => navigate(routes.createProject)}>
            <RrPlus className="mr-2 size-5" />
            New Project
          </Button>
        </div>

        <RenderQueryPage
          result={queryResult}
          emptyComponent={() => (
            <StatusPage
              message="No Projects Found"
              description="Create your first project to start using the platform"
            />
          )}
          render={(projects) => (
            <div className="grid grid-cols-3 gap-6">
              {projects.map((project) => (
                <ProjectDetails
                  key={project.id}
                  id={project.id}
                  name={project.name}
                  description={project.description}
                  status={project.status}
                />
              ))}
            </div>
          )}
        />
      </div>
    </>
  )
}

export default ProjectsList

function ProjectDetails(project: Project) {
  const status = getStatusText(project.status)

  return (
    <Card key={project.id} className="flex flex-col overflow-hidden bg-gray-900">
      <div className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">{project.name}</h3>
          {status != '' && (
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                project.status == 3 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
              }`}>
              {status}
            </span>
          )}
        </div>
        <p className="mt-2 text-sm text-gray-500">{project.description}</p>
      </div>
      <div className="grow" />
      <div className="flex justify-between bg-gray-100 px-6 py-3">
        <Button title="Open" size="sm" onClick={() => openProject(project)} />

        <DropdownMenu>
          <MenuTrigger asChild>
            <Button size="sm" variant="ghost">
              <RrSettings className="mr-1 size-4" />
              Manage
            </Button>
          </MenuTrigger>
          <MenuContent className="w-56">
            <MenuItem
              label="Delete"
              icon={<RrTrash className="size-4" />}
              onClick={() => navigate(routes.deleteProject, { state: project.id })}
            />
            <MenuItem label="Edit" icon={<RrPencil className="size-4" />} />
          </MenuContent>
        </DropdownMenu>
      </div>
    </Card>
  )
}

function openProject(project: Project) {
  if (project.status == 2) return navigate(routes.configureCluster, { state: project.id })
  if (project.status == 3) return navigate(routes.servicesList, { state: project.id })
  else throw new Error('invalid status')
}

function getStatusText(status: number): string {
  switch (status) {
    case 1:
      return 'Pending'
    case 2:
      return 'Creating'
    default:
      return ''
  }
}
