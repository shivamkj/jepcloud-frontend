// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { EnvVariableInput } from 'app/env-vars/env-input'
import { EnvInput } from 'app/env-vars/env-input/schema'
import { EnvListing } from 'app/settings/environement/utils/schema'
import { GitAccountsList } from 'app/settings/git-accounts/utils/schema'
import { RegistryListing } from 'app/settings/registry/utils/schema'
import { appSource } from 'app/shared/enums'
import { apiUrl, getProjectDetails } from 'app/shared/helpers'
import { getEnvList, getGitAccountList, getRegistryList } from 'app/shared/query-func'
import { allServices, envList, gitAccountList, registryList } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { AsyncSelect } from 'fe/core/components/async-select'
import { getFormContext, useForm } from 'fe/core/form'
import { Form } from 'fe/core/form/components'
import { queryClient } from 'fe/core/react-query'
import { post } from 'fe/core/request'
import { getProjectId, navigate } from 'fe/core/routing'
import { toast } from 'fe/core/toast-manager'
import { Button } from 'fe/ui/basic/button'
import { SectionCard } from 'fe/ui/basic/card'
import { useController, UseFormReturn } from 'fe/ui/form'
import { DependentField } from 'fe/ui/inputs/dependent-field'
import { InputError } from 'fe/ui/inputs/error'
import { Input } from 'fe/ui/inputs/input'
import { Label } from 'fe/ui/inputs/label'
import { RadioCheckBox, RadioGroup } from 'fe/ui/inputs/radio'
import { Select } from 'fe/ui/inputs/select'
import { AlertDanger } from 'fe/ui/notify/alert'
import { InstanceSelectorBase } from './instance-selector/selector'
import { Service, serviceDetail } from './utils/create-service'
import { NetworkingDetails, ThreeColumn, TwoColumn } from './utils/network-details'
import { langOptions } from './utils/options'

export default function NewBackendPage() {
  const formCtx = useForm<Service>(serviceDetail, { defaultValues: { network: [{ isPublic: true, healthPath: '/' }] } })
  const {
    register,
    formState: { isSubmitSuccessful, isSubmitting }
  } = formCtx.hooks
  const rootError = formCtx.hooks.formState.errors.root

  async function handleSubmit(data: Service) {
    const reqBody = {
      ...data,
      source: parseInt(data.source as any as string),
      envName: data.env.name,
      env: data.env.id,
      instanceType: data.instanceType.name,
      image: data.image.trim() + ':' + data.tag.trim(),
      tag: undefined,
      cloud: getProjectDetails().cloud
    }
    await post<number>(`${apiUrl}/p/${getProjectId()}/app`, reqBody)
    toast.success('Service created successfully')
    await queryClient.invalidateQueries({ queryKey: allServices() })
    navigate(routes.servicesList)
  }

  return (
    <Form ctx={formCtx} handleSubmit={handleSubmit} hideError>
      <SectionCard title="Basic Details">
        <TwoColumn>
          <Input label="Name" {...register('name')} />
          <AsyncSelect<Service, EnvListing[], EnvListing>
            label="Select Environment"
            name="env"
            queryOptions={{ queryKey: envList(), queryFn: getEnvList }}
            optionsMapper={(e) => e.map((e) => ({ value: e, label: e.name }))}
            isSelectedValue={(selected, e) => e.id == selected?.id}
          />
        </TwoColumn>
      </SectionCard>

      <InstanceSelector />

      <SectionCard title="App Details" bodyClass="space-y-6">
        <div>
          <Label className="mb-1.5 block">Source:</Label>
          <InputError<Service> name="source" />
          <RadioGroup className="flex flex-row gap-2">
            <RadioCheckBox value={appSource.git} className="w-1/2" label="Git Repo" {...register('source')} />
            <RadioCheckBox
              value={appSource.container}
              className="w-1/2"
              label="Container Image"
              {...register('source')}
            />
          </RadioGroup>
        </div>

        <DependentField<Service>
          watch={[['source'], (source) => source == appSource.git]}
          fieldNames={['lang', 'branch', 'rootDir']}
          render={() => (
            <>
              <TwoColumn>
                <Select<Service> label="Language" name="lang" options={langOptions} />
                <AsyncSelect<Service, GitAccountsList[], GitAccountsList>
                  label="Git Account"
                  name="gitAccount"
                  queryOptions={{ queryKey: gitAccountList(), queryFn: getGitAccountList }}
                  optionsMapper={(e) => e.map((e) => ({ value: e, label: e.accountName }))}
                  isSelectedValue={(selected, e) => e.id == selected?.id}
                />
              </TwoColumn>

              <TwoColumn>
                <Input label="Git Repository Name" placeholder="main" {...register('repoName')} />
                <Input label="Branch Name" placeholder="main" {...register('branch')} />
              </TwoColumn>
            </>
          )}
        />

        <DependentField<Service>
          watch={[['source'], (source) => source == appSource.container]}
          fieldNames={['repo', 'image', 'buildCommand', 'startCommand']}
          render={() => (
            <>
              <ThreeColumn>
                <AsyncSelect<Service, RegistryListing[]>
                  label="Select Container Registry"
                  name="repo"
                  queryOptions={{ queryKey: registryList(), queryFn: getRegistryList }}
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
      </SectionCard>

      <SectionCard title="Networking Details" bodyClass="space-y-6">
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

function InstanceSelector() {
  const ctx = getFormContext<Service>()
  const project = getProjectDetails()

  const {
    field: { onChange, value }
  } = useController({
    name: 'instanceType',
    control: ctx.hooks.control,
    rules: ctx.schema.shape.instance
  })

  return (
    <SectionCard title="Instance Size">
      <InputError<Service> name="instanceType" />
      <InstanceSelectorBase
        cloud={project.cloud}
        region={project.region}
        instanceType={value}
        setInstanceType={onChange}
      />
    </SectionCard>
  )
}
