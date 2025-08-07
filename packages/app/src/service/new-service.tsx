// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { EnvVariableInput } from 'app/env-vars/env-input'
import { envInput, EnvInput } from 'app/env-vars/env-input/schema'
import { getProjectApi, projectKey } from 'app/projects/components/query'
import { Form, getFormContext, InferType, s, SubmitButton, useForm } from 'core/form'
import { RenderQueryPage, useQuery } from 'core/react-query'
import { getProjectId } from 'core/routing/custom-utils'
import { SectionCard } from 'ui/basic/card'
import { useController, UseFormReturn } from 'ui/form'
import { Input } from 'ui/inputs/input'
import { Label } from 'ui/inputs/label'
import { RadioCheckBox, RadioGroup } from 'ui/inputs/radio'
import { InstanceSelectorBase } from './instance-selector/selector'

const selectedInstance = s.object({
  id: s.number(),
  name: s.string()
})

export type SelectedInstance = InferType<typeof selectedInstance>

const appDetail = s.object({
  id: s.string(),
  name: s.string(),
  instance: selectedInstance,
  ...envInput.shape
})

type AppDetail = InferType<typeof appDetail>

export default function NewBackendPage() {
  const projectId = getProjectId()
  const formCtx = useForm<AppDetail>(appDetail)
  const { register } = formCtx.hooks

  function handleSubmit(data: AppDetail) {
    console.log('submitted', data)
  }

  return (
    <Form ctx={formCtx} handleSubmit={handleSubmit}>
      <SectionCard title="Basic Details" bodyClass="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input label="ID" {...register('id')} />
          <Input label="Name" {...register('name')} />
        </div>
      </SectionCard>

      <InstanceSelector projectId={projectId} />

      <SectionCard title="Env Variable">
        <EnvVariableInput
          formHook={formCtx.hooks as unknown as UseFormReturn<EnvInput>}
          isEditing={false}
          isNew={true}
        />
      </SectionCard>

      <SectionCard title="Networking">
        <div>
          <Label className="mb-1.5 block">Visibility:</Label>
          <RadioGroup className="flex flex-row gap-2">
            <RadioCheckBox value="option1" className="w-1/2" name="example" label="Public" />
            <RadioCheckBox value="option2" className="w-1/2" name="example" label="Private" />
          </RadioGroup>
        </div>
      </SectionCard>

      <SubmitButton>Submit</SubmitButton>
    </Form>
  )
}

function InstanceSelector({ projectId }: { projectId: number }) {
  const ctx = getFormContext<AppDetail>()
  const project = useQuery({ queryKey: projectKey(projectId), queryFn: () => getProjectApi() })

  const {
    field: { onChange, value }
  } = useController({
    name: 'instance',
    control: ctx.hooks.control,
    rules: ctx.schema.shape.instance
  })

  return (
    <RenderQueryPage
      result={project}
      render={(project) => {
        return (
          <SectionCard title="Instance Size">
            <InstanceSelectorBase
              cloud={project.cloud}
              region={project.region}
              instanceType={value}
              setInstanceType={onChange}
            />
          </SectionCard>
        )
      }}
    />
  )
}
