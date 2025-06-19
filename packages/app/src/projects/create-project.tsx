// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Form, InferType, s, SubmitButton, useForm } from 'core/form'
import { updateListItem } from 'core/react-query'
import { post } from 'core/request'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { Input } from 'ui/inputs/input'
import { apiUrl } from './components/helpers'
import { projectKey } from './components/query'
import { ProjectShell } from './components/shell'
import { Project, projectSetupRoute } from './components/utils'

const projectDetail = s.object({
  name: s.string(),
  description: s.string(),
})

type ProjectDetail = InferType<typeof projectDetail>

export default function CreateProject() {
  const formCtx = useForm<ProjectDetail>(projectDetail)
  const { register } = formCtx.hooks

  async function handleSubmit(data: ProjectDetail) {
    const id = await post<number>(`${apiUrl}/project`, data)
    toast.success('Project Created Successfully')

    // Add item to cache list and navigate to next page
    const status = 1
    const newProject = { id, description: data.description, name: data.name, status }
    await updateListItem<Project>(projectKey(id), (_) => newProject)
    navigate(projectSetupRoute(status), { replace: true, state: id })
  }

  return (
    <ProjectShell title="Project Details" step={1}>
      <Form className="flex flex-col gap-6" ctx={formCtx} handleSubmit={handleSubmit}>
        <Input label="Project Name" {...register('name')} />
        <Input label="Description" {...register('description')} />

        <SubmitButton className="w-full bg-primary-600 hover:bg-primary-700" title="Next" />
      </Form>
    </ProjectShell>
  )
}
