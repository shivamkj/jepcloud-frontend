// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { EnvVariableInput } from 'app/env-vars/env-input'
import { EnvInput } from 'app/env-vars/env-input/schema'
import { EnvListing } from 'app/settings/environement/utils/schema'
import { RegistryListing } from 'app/settings/registry/utils/schema'
import { apiUrl } from 'app/shared/helpers'
import { queryKeys } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { AsyncSelect } from 'core/components/async-select'
import { getFormContext, useForm } from 'core/form'
import { Form } from 'core/form/components'
import { queryClient, RenderQueryPage, useQuery } from 'core/react-query'
import { post } from 'core/request'
import { navigate } from 'core/routing'
import { getProjectId } from 'core/routing/custom-utils'
import { toast } from 'core/toast-manager'
import { Button } from 'ui/basic/button'
import { SectionCard } from 'ui/basic/card'
import { useController, UseFormReturn } from 'ui/form'
import { DependentField } from 'ui/inputs/dependent-field'
import { InputError } from 'ui/inputs/error'
import { Input } from 'ui/inputs/input'
import { Label } from 'ui/inputs/label'
import { RadioCheckBox, RadioGroup } from 'ui/inputs/radio'
import { Select } from 'ui/inputs/select'
import { AlertDanger } from 'ui/notify/alert'
import { InstanceSelectorBase } from './instance-selector/selector'
import { Service, serviceDetail } from './utils/create-service'
import { NetworkingDetails, ThreeColumn, TwoColumn } from './utils/network-details'
import { langOptions } from './utils/options'

export default function NewBackendPage() {
  const projectId = getProjectId()
  const formCtx = useForm<Service>(serviceDetail, { defaultValues: { network: [{ visible: 1, healthPath: '/' }] } })
  const {
    register,
    formState: { isSubmitSuccessful, isSubmitting }
  } = formCtx.hooks
  const rootError = formCtx.hooks.formState.errors.root

  async function handleSubmit(data: Service) {
    const reqBody = {
      ...data,
      source: parseInt(data.source as any as string),
      envName: getEnvName(data.env),
      instance: data.instance.name
    }
    await post<number>(`${apiUrl}/app`, reqBody)
    toast.success('Service created successfully')
    navigate(routes.servicesList)
  }

  return (
    <Form ctx={formCtx} handleSubmit={handleSubmit} hideError>
      <SectionCard title="Basic Details">
        <TwoColumn>
          <Input label="Name" {...register('name')} />
          <AsyncSelect<Service, EnvListing[]>
            label="Select Environment"
            name="env"
            queryOptions={queryKeys.env.list}
            optionsMapper={(e) => e.map((e) => ({ value: e.id, label: e.name }))}
          />
        </TwoColumn>
      </SectionCard>

      <InstanceSelector projectId={projectId} />

      <SectionCard title="Service Details" bodyClass="space-y-6">
        <div>
          <Label className="mb-1.5 block">Source:</Label>
          <InputError<Service> name="source" />
          <RadioGroup className="flex flex-row gap-2">
            <RadioCheckBox value={1} className="w-1/2" label="Git Repo" {...register('source')} />
            <RadioCheckBox value={2} className="w-1/2" label="Container Image" {...register('source')} />
          </RadioGroup>
        </div>

        <DependentField<Service>
          watch={[['source'], (source) => source == 1]}
          fieldNames={['lang', 'branch', 'rootDir']}
          render={() => (
            <ThreeColumn>
              <Select<Service> label="Language" name="lang" options={langOptions} />
              <Input label="Branch Name" placeholder="main" {...register('branch')} />
              <Input label="Root Directory" placeholder="/" {...register('rootDir')} />
            </ThreeColumn>
          )}
        />

        <DependentField<Service>
          watch={[['source'], (source) => source == 2]}
          fieldNames={['repo', 'image', 'buildCommand', 'startCommand']}
          render={() => (
            <>
              <ThreeColumn>
                <AsyncSelect<Service, RegistryListing[]>
                  label="Select Container Registry"
                  name="repo"
                  queryOptions={queryKeys.registry.list}
                  optionsMapper={(e) => e.map((e) => ({ label: e.name, value: e.id }))}
                />
                <Input label="Image Name" {...register('image')} />
                <Input label="Image Tag" {...register('tag')} />
              </ThreeColumn>

              <Input
                label="Run Command"
                placeholder="npm run start"
                {...register('startCommand', { required: false })}
              />
            </>
          )}
        />

        <DependentField<Service>
          watch={[['source'], (source) => source == 1]}
          fieldNames={['buildCommand']}
          render={() => (
            <TwoColumn>
              <Input label="Build Command" placeholder="npm run build" {...register('buildCommand')} />
              <Input label="Run Command" placeholder="npm run start" {...register('startCommand')} />
            </TwoColumn>
          )}
        />

        <EnvVariableInput
          formHook={formCtx.hooks as unknown as UseFormReturn<EnvInput>}
          isEditing={false}
          isNew={true}
        />

        <h4>Networking Details</h4>
        <NetworkingDetails index={0} register={register} />
      </SectionCard>

      <div className="space-x-4 text-right">
        {rootError && (
          <AlertDanger title={rootError.message!} description={rootError.type as string} className="mb-4" />
        )}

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

function InstanceSelector({ projectId }: { projectId: number }) {
  const ctx = getFormContext<Service>()
  const project = useQuery(queryKeys.project.detail(projectId))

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
            <InputError<Service> name="instance" />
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

function getEnvName(env: number): string {
  const envs = queryClient.getQueryData<EnvListing[]>(queryKeys.env.list.queryKey)
  const envName = envs!.find((e) => e.id == env)?.name
  if (envName == null) throw new Error('env data not found')
  return envName
}
