// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ProjectShell } from 'app/components/shell'
import { apiUrl } from 'app/utils/constants'
import { Form, registerFunc, SubmitButton, useForm } from 'core/form'
import { updateListItem } from 'core/react-query'
import { post } from 'core/request'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { Input } from 'ui/inputs/input'
import { createFormSchema, InferSchemaType, s } from 'ui/inputs/schema'
import { projectKey } from './components/query'
import { Project, projectSetupRoute } from './components/utils'

const projectDetail = createFormSchema({
  name: s.string().required(),
  description: s.string().required(),
})

type ProjectDetail = InferSchemaType<typeof projectDetail>

export default function CreateProject() {
  const formHooks = useForm<ProjectDetail>()
  const register = registerFunc(formHooks.register, projectDetail)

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
      <Form className="flex flex-col gap-6" hooks={formHooks} handleSubmit={handleSubmit} schema={projectDetail}>
        <Input label="Project Name" {...register('name')} />
        <Input label="Description" {...register('description')} />

        <SubmitButton className="w-full bg-primary-600 hover:bg-primary-700" title="Next" />
      </Form>
    </ProjectShell>
  )
}
