// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { platforms } from 'app/shared/data/providers'
import { CloudRegion } from 'app/shared/data/regions'
import { apiUrl } from 'app/shared/helpers'
import { queryKeys } from 'app/shared/query-keys'
import { AsyncSelect } from 'core/components/async-select'
import { InferType, s, useForm } from 'core/form'
import { Form, SubmitButton } from 'core/form/components'
import { post } from 'core/request'
import { useLocation } from 'core/routing'
import { Navigate } from 'core/routing/components'
import { toast } from 'core/toast-manager'
import { UseFormReturn, useWatch } from 'ui/form'
import { Input } from 'ui/inputs/input'
import { Select } from 'ui/inputs/select'
import { CloudCredInput } from './components/cloud-cred'
import { ProjectShell } from './components/shell'
import { cloudCredentials, clusterRequest } from './components/utils'

const awsDetails = s.object({})

const projectDetail = s.object({
  cloud: s.number(),
  region: s.string(),
  key: s.string().optional(),
  cloudDetails: s
    .object({
      aws: awsDetails.optional()
    })
    .optional(),
  ...cloudCredentials.shape
})

export type ConfigureCluster = InferType<typeof projectDetail>

export default function ConfigureCluster() {
  const { state: projectId }: { state: number | undefined } = useLocation()
  if (projectId == null) return <Navigate to="/" replace />

  const formCtx = useForm<ConfigureCluster>(projectDetail)
  const { register } = formCtx.hooks

  async function handleSubmit(data: ConfigureCluster) {
    await post(`${apiUrl}/project/${projectId}/create`, clusterRequest(data), {
      query: { cloud: data.cloud.toString() }
    })
    toast.success('Details Submitted Successfully')
  }

  return (
    <ProjectShell title="Configure Project" step={2} maxWidth={1000}>
      <Form className="mb-4 flex flex-col gap-6" ctx={formCtx} handleSubmit={handleSubmit}>
        <div className="flex gap-4">
          <Select<ConfigureCluster> name="cloud" label="Cloud Platform" options={platforms} wrapClass="w-1/2" />
          <SelectRegion form={formCtx.hooks} />
        </div>

        <div className="flex gap-4">
          <Input placeholder="SSH Key Name" wrapClass="w-1/2" {...register('key')} />
        </div>

        <EnterCredentials form={formCtx.hooks} />

        <SubmitButton className="w-full bg-primary-600 hover:bg-primary-700" title="Start Setup" />
      </Form>
    </ProjectShell>
  )
}

function SelectRegion({ form }: { form: UseFormReturn<ConfigureCluster> }) {
  const [cloud] = useWatch({ control: form.control, name: ['cloud'] }) as [number | undefined]

  if (cloud == null) return <div />
  return (
    <AsyncSelect<ConfigureCluster, CloudRegion[]>
      name="region"
      label="Region:"
      wrapClass="w-1/2"
      deps={[cloud]}
      queryOptions={queryKeys.regions.list(cloud)}
      optionsMapper={(r) => r.map((r) => ({ label: r.name, value: r.id }))}
    />
  )
}

function EnterCredentials({ form }: { form: UseFormReturn<ConfigureCluster> }) {
  const [cloud] = useWatch({ control: form.control, name: ['cloud'] }) as [number | undefined]

  if (cloud == null) return undefined
  return CloudCredInput(cloud, form.register)
}
