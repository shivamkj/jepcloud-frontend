// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { CloudRegion, platforms } from 'app/shared/data/providers'
import { apiUrl } from 'app/shared/helpers'
import { getRegions } from 'app/shared/query-func'
import { regions } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { AsyncSelect } from 'fe/core/components/async-select'
import { InferType, s, useForm } from 'fe/core/form'
import { Form, SubmitButton } from 'fe/core/form/components'
import { post } from 'fe/core/request'
import { useLocation } from 'fe/core/routing'
import { Navigate } from 'fe/core/routing/components'
import { toast } from 'fe/core/toast-manager'
import { UseFormReturn, useWatch } from 'fe/ui/form'
import { Select } from 'fe/ui/inputs/select'
import { CloudCredInput } from './components/cloud-cred'
import { ProjectShell } from './components/shell'
import { cloudCredentials, clusterRequest } from './components/utils'

const awsDetails = s.object({})

const projectDetail = s.object({
  cloud: s.number(),
  region: s.string(),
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
  if (projectId == null) return <Navigate to={routes.listProjects} replace />

  const formCtx = useForm<ConfigureCluster>(projectDetail)

  async function handleSubmit(data: ConfigureCluster) {
    await post(`${apiUrl}/m/project/create/${projectId}`, clusterRequest(data), {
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

        <EnterCredentials form={formCtx.hooks} />

        <SubmitButton className="bg-primary-600 hover:bg-primary-700 w-full" title="Start Setup" />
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
      queryOptions={{ queryKey: regions(cloud), queryFn: getRegions }}
      optionsMapper={(r) => r.map((r) => ({ label: r.name, value: r.id }))}
    />
  )
}

function EnterCredentials({ form }: { form: UseFormReturn<ConfigureCluster> }) {
  const [cloud] = useWatch({ control: form.control, name: ['cloud'] }) as [number | undefined]

  if (cloud == null) return undefined
  return CloudCredInput(cloud, form.register)
}
