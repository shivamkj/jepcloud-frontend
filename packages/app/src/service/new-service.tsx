// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { EnvVariableInput } from 'app/env-vars/env-input'
import { EnvInput } from 'app/env-vars/env-input/schema'
import { LbList } from 'app/lb/utils/types'
import { DomainList } from 'app/settings/domains/utils/query'
import { EnvListing } from 'app/settings/environement/utils/schema'
import { RegistryListing } from 'app/settings/registry/utils/schema'
import { apiUrl } from 'app/shared/helpers'
import { queryKeys } from 'app/shared/query-keys'
import { AsyncSelect } from 'core/components/async-select'
import { getFormContext, useForm } from 'core/form'
import { Form } from 'core/form/components'
import { queryClient, RenderQueryPage, useQuery } from 'core/react-query'
import { post } from 'core/request'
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
import { Select, SelectOption } from 'ui/inputs/select'
import { InstanceSelectorBase } from './instance-selector/selector'
import { Service, serviceDetail } from './utils/create-service'
import { langOptions, proxyOptions } from './utils/options'
import { proxyType } from './utils/service'

export default function NewBackendPage() {
  const projectId = getProjectId()
  const formCtx = useForm<Service>(serviceDetail, { defaultValues: { visible: 1, healthPath: '/' } })
  const {
    register,
    formState: { isSubmitSuccessful, isSubmitting }
  } = formCtx.hooks

  async function handleSubmit(data: Service) {
    const envs = queryClient.getQueryData<SelectOption[]>(queryKeys.env.list.queryKey)
    const envName = envs!.find((e) => e.value == data.env)?.label
    if (envName == null) throw new Error('env data not found')
    await post<number>(`${apiUrl}/service`, { ...data, envName, instance: data.instance.name })
    toast.success('Service created successfully')
  }

  return (
    <Form ctx={formCtx} handleSubmit={handleSubmit}>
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
            <RadioCheckBox value="1" className="w-1/2" label="Git Repo" {...register('source')} />
            <RadioCheckBox value="2" className="w-1/2" label="Container Image" {...register('source')} />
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
          fieldNames={['repo', 'image']}
          render={() => (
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
          )}
        />

        <TwoColumn>
          <Input label="Build Command" placeholder="npm run build" {...register('buildCommand')} />
          <Input label="Run Command" placeholder="npm run start" {...register('startCommand')} />
        </TwoColumn>

        <EnvVariableInput
          formHook={formCtx.hooks as unknown as UseFormReturn<EnvInput>}
          isEditing={false}
          isNew={true}
        />

        <h4>Networking Details</h4>

        <ThreeColumn>
          <Select<Service>
            label="Visibility:"
            name="visible"
            options={[
              { label: 'Public', value: 1 },
              { label: 'Private', value: 2 }
            ]}
          />
          <Input
            label="Port Number"
            {...register('port', { validate: (num: number) => !isNaN(num) && num >= 1 && num <= 65535 })}
          />
          <Input label="Health Check Path" {...register('healthPath')} />
        </ThreeColumn>

        <DependentField<Service>
          watch={[['visible'], (visible) => visible == 1]}
          fieldNames={['proxy', 'subDomain', 'path']}
          render={() => (
            <>
              <TwoColumn>
                <Select<Service> label="Expose Via:" name="proxy" options={proxyOptions} />
                <DependentField<Service>
                  watch={[['proxy'], (proxy) => proxy == proxyType.loadBalancer]}
                  fieldNames={['lb']}
                  render={() => (
                    <AsyncSelect<Service, LbList[]>
                      label="Select LoadBalancer"
                      name="lb"
                      queryOptions={queryKeys.lb.list}
                      optionsMapper={(e) => e.map((e) => ({ label: e.name, value: e.id }))}
                    />
                  )}
                />
                <DependentField<Service>
                  watch={[['proxy'], (proxy) => proxy == proxyType.host]}
                  fieldNames={['domain']}
                  render={() => (
                    <AsyncSelect<Service, DomainList[]>
                      label="Select domain"
                      name="domain"
                      queryOptions={queryKeys.domain.select}
                      optionsMapper={(e) => e.map((e) => ({ label: e.name, value: e.id }))}
                    />
                  )}
                />
              </TwoColumn>

              <TwoColumn>
                <Input label="Subdomain Name" {...register('subDomain')} />
                <Input label="Url Path" {...register('path')} />
              </TwoColumn>
            </>
          )}
        />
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

function ThreeColumn({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-3 gap-4">{children}</div>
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
