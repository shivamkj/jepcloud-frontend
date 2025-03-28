// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Project } from 'app/pages/projects'
import { apiUrl } from 'app/utils/constants'
import { Form, registerFunc, SubmitButton, useForm } from 'core/form'
import { updateListItem } from 'core/react-query'
import { post } from 'core/request'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { Input } from 'ui/inputs/input'
import { createFormSchema, InferSchemaType, s } from 'ui/inputs/schema'
import { projectSetupRoute } from '../components/project-step'
import { ProjectShell } from '../components/shell'

const projectDetail = createFormSchema({
  name: s.string().required(),
  description: s.string().required(),
})

type ProjectDetail = InferSchemaType<typeof projectDetail>

export default function SetupProject() {
  const formHooks = useForm<ProjectDetail>()
  const register = registerFunc(formHooks.register, projectDetail)

  async function handleSubmit(data: ProjectDetail) {
    const { data: id } = await post<number>(`${apiUrl}/project`, data)
    toast.success('Project Created Successfully')
    const status = 1
    await updateListItem<Project>(['project', id.toString()], (_) => ({ id, status: status, ...data }))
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
