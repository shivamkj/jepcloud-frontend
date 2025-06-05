// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { AsyncSelect } from 'core/components/async-select'
import { Form, InferType, s, SubmitButton, useForm } from 'core/form'
import { post } from 'core/request'
import { Navigate, useLocation } from 'core/routing'
import { toast } from 'core/toast-manager'
import { platforms } from 'shared/data/providers'
import { getRegionsWithIcons } from 'shared/data/regions'
import { registerFunc, UseFormReturn, useWatch } from 'ui/form'
import { Input } from 'ui/inputs/input'
import { Select } from 'ui/inputs/select'
import { ProjectShell } from '../components/shell'
import { clusterRequest, nextStep } from '../components/utils'
import { apiUrl } from '../utils/helpers'

const awsDetails = s.object({})

const projectDetail = s.object({
  cloud: s.number(),
  region: s.string(),
  key: s.string().optional(),
  aws: awsDetails.optional(),
})

export type ConfigureCluster = InferType<typeof projectDetail>

export default function ConfigureCluster() {
  const { state: projectId }: { state: number | undefined } = useLocation()
  if (projectId == null) return <Navigate to="/" replace />

  const formHooks = useForm<ConfigureCluster>()
  const register = registerFunc(formHooks.register, projectDetail)

  async function handleSubmit(data: ConfigureCluster) {
    await post(`${apiUrl}/project/${projectId}/configure`, clusterRequest(data), {
      query: { cloud: data.cloud.toString() },
    })
    toast.success('Details Submitted Successfully')
    await nextStep(projectId!, 2)
  }

  return (
    <ProjectShell title="Configure Project" step={2} maxWidth={1000}>
      <Form className="mb-4 flex flex-col gap-6" hooks={formHooks} handleSubmit={handleSubmit} schema={projectDetail}>
        <div className="flex gap-4">
          <Select<ConfigureCluster> name="cloud" label="Cloud Platform" options={platforms} wrapClass="w-1/2" />
          <SelectRegion form={formHooks} />
        </div>

        <div className="flex gap-4">
          <Input placeholder="SSH Key Name" wrapClass="w-1/2" {...register('key')} />
        </div>

        <SubmitButton className="w-full bg-primary-600 hover:bg-primary-700" title="Start Setup" />
      </Form>
    </ProjectShell>
  )
}

function SelectRegion({ form }: { form: UseFormReturn<ConfigureCluster> }) {
  const [cloud] = useWatch({ control: form.control, name: ['cloud'] }) as [number | undefined]

  if (cloud == null) return <div />
  return (
    <AsyncSelect<ConfigureCluster>
      name="region"
      label="Region:"
      wrapClass="w-1/2"
      deps={[cloud]}
      queryKey={['cloud', 'region', cloud]}
      queryFn={async ({ queryKey }) => getRegionsWithIcons(apiUrl, queryKey[2] as number)}
    />
  )
}
