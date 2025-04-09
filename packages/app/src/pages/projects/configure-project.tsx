// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ProjectShell } from 'app/components/shell'
import { apiUrl } from 'app/utils/constants'
import { platforms } from 'app/utils/data/cloud-providers'
import { getRegionsWithIcons } from 'app/utils/data/regions'
import { Form, SubmitButton, useForm } from 'core/form'
import { SelectAsync } from 'core/form/select'
import { useQuery } from 'core/react-query'
import { post } from 'core/request'
import { Navigate, useLocation } from 'core/routing'
import { toast } from 'core/toast-manager'
import { useEffect } from 'react'
import { UseFormReturn, useWatch } from 'ui/form'
import { createFormSchema, InferSchemaType, s } from 'ui/inputs/schema'
import { Select } from 'ui/inputs/select'
import { clusterRequest, nextStep } from './components/utils'

const awsDetails = createFormSchema({})

const projectDetail = createFormSchema({
  cloud: s.number().required(),
  region: s.string().required(),
  aws: s.object(awsDetails),
})

export type ConfigureCluster = InferSchemaType<typeof projectDetail>

export default function ConfigureCluster() {
  const { state: projectId }: { state: number | undefined } = useLocation()
  if (projectId == null) return <Navigate to="/" replace />

  const formHooks = useForm<ConfigureCluster>()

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

        <SubmitButton className="w-full bg-primary-600 hover:bg-primary-700" title="Start Setup" />
      </Form>
    </ProjectShell>
  )
}

function SelectRegion({ form }: { form: UseFormReturn<ConfigureCluster> }) {
  const [cloud] = useWatch({ control: form.control, name: ['cloud'] }) as [number | undefined]

  useEffect(() => {
    // reset region selection whenever selected cloud platform changes
    form.resetField('region')
  }, [cloud])

  const regionsQuery = useQuery({
    queryKey: ['cloud', 'region', cloud],
    queryFn: async ({ queryKey }) => {
      const cloud = queryKey[2]
      if (cloud == null) return []
      return getRegionsWithIcons(cloud as number)
    },
  })

  if (cloud == null) return <div />

  return <SelectAsync<ConfigureCluster> name="region" label="Region:" options={regionsQuery} wrapClass="w-1/2" />
}
