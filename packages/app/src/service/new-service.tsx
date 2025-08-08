// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { EnvVariableInput } from 'app/env-vars/env-input'
import { envInput, EnvInput } from 'app/env-vars/env-input/schema'
import { getProjectApi, projectKey } from 'app/projects/components/query'
import { Form, getFormContext, InferType, s, useForm } from 'core/form'
import { RenderQueryPage, useQuery } from 'core/react-query'
import { getProjectId } from 'core/routing/custom-utils'
import { Button } from 'ui/basic/button'
import { SectionCard } from 'ui/basic/card'
import { useController, UseFormReturn } from 'ui/form'
import { DependentField } from 'ui/inputs/dependent-field'
import { Input } from 'ui/inputs/input'
import { Label } from 'ui/inputs/label'
import { RadioCheckBox, RadioGroup } from 'ui/inputs/radio'
import { Select } from 'ui/inputs/select'
import { InstanceSelectorBase } from './instance-selector/selector'

const selectedInstance = s.object({
  id: s.number(),
  name: s.string()
})

export type SelectedInstance = InferType<typeof selectedInstance>

const serviceDetail = s.object({
  name: s.string(),
  env: s.string(),
  instance: selectedInstance,
  source: s.enum([1, 2]),
  // git repo details
  lang: s.string(),
  branch: s.string(),
  rootDir: s.string().optional(),
  // container repo details
  repo: s.number(),
  image: s.string(),
  // other details
  visible: s.enum([1, 2]),
  outLink: s.enum([1, 2]),
  health: s.string(),
  command: s.object({
    build: s.string(),
    start: s.string()
  }),
  ...envInput.shape
})

type Service = InferType<typeof serviceDetail>

export default function NewBackendPage() {
  const projectId = getProjectId()
  const formCtx = useForm<Service>(serviceDetail, { defaultValues: { visible: 1, health: '/' } })
  const {
    register,
    formState: { isSubmitSuccessful, isSubmitting }
  } = formCtx.hooks

  function handleSubmit(data: Service) {
    console.log('submitted', data)
  }

  return (
    <Form ctx={formCtx} handleSubmit={handleSubmit}>
      <SectionCard title="Basic Details">
        <TwoColumn>
          <Input label="Name" {...register('name')} />
          <Input label="Environment" {...register('env')} />
        </TwoColumn>
      </SectionCard>

      <InstanceSelector projectId={projectId} />

      <SectionCard title="Service Details" bodyClass="space-y-4">
        <div>
          <Label className="mb-1.5 block">Source:</Label>
          <RadioGroup className="flex flex-row gap-2">
            <RadioCheckBox value="1" className="w-1/2" label="Git Repo" {...register('source')} />
            <RadioCheckBox value="2" className="w-1/2" label="Container Image" {...register('source')} />
          </RadioGroup>
        </div>

        <DependentField<Service>
          watch={[['source'], (source) => source == 1]}
          fieldNames={['lang', 'branch', 'rootDir']}
          render={() => (
            <>
              <Input label="Language" {...register('lang')} />
              <TwoColumn>
                <Input label="Branch Name" {...register('branch')} />
                <Input label="Root Directory" {...register('rootDir')} />
              </TwoColumn>
            </>
          )}
        />

        <DependentField<Service>
          watch={[['source'], (source) => source == 2]}
          fieldNames={['repo', 'image']}
          render={() => (
            <TwoColumn>
              <Input label="Container Repository" {...register('repo')} />
              <Input label="Image Name and tag" {...register('image')} />
            </TwoColumn>
          )}
        />

        <TwoColumn>
          <Input label="Build Command" {...register('command.build')} />
          <Input label="Run Command" {...register('command.start')} />
        </TwoColumn>

        <EnvVariableInput
          formHook={formCtx.hooks as unknown as UseFormReturn<EnvInput>}
          isEditing={false}
          isNew={true}
        />

        <TwoColumn>
          <Select<Service>
            label="Visibility:"
            name="visible"
            options={[
              { label: 'Public', value: 1 },
              { label: 'Private', value: 2 }
            ]}
          />
          <Select<Service>
            label="Expose Via:"
            name="outLink"
            options={[
              { label: 'Load Balancer', value: 1 },
              { label: 'Same host nginx', value: 2 }
            ]}
          />
        </TwoColumn>

        <TwoColumn>
          <Input label="Health Check Path" {...register('health')} />
        </TwoColumn>
      </SectionCard>

      <div className="text-right">
        <Button
          size="lg"
          type="submit"
          loading={isSubmitting}
          disabled={isSubmitSuccessful}
          title="Start Service Deployment"
        />
      </div>
    </Form>
  )
}

function TwoColumn({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-4">{children}</div>
}

function InstanceSelector({ projectId }: { projectId: number }) {
  const ctx = getFormContext<Service>()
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
