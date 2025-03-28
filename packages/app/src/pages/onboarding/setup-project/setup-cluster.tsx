// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { LogLine, LogViewer } from 'app/pages/monitoring/components/log-viewer'
import { Cloud, platforms } from 'app/utils/data/cloud-providers'
import { getRegionsWithIcons } from 'app/utils/data/regions'
import { Form, registerFunc, SubmitButton, useForm } from 'core/form'
import { Navigate, useLocation } from 'core/routing'
import { toast } from 'core/toast-manager'
import { DependentField } from 'ui/inputs/dependent-field'
import { createFormSchema, InferSchemaType, s } from 'ui/inputs/schema'
import { SecretInput } from 'ui/inputs/secret-input'
import { Select, SelectOption } from 'ui/inputs/select'
import { ProjectShell } from '../components/shell'

const awsDetails = createFormSchema({
  accessKey: s.string().required(),
  secretKey: s.string().required(),
})

const projectDetail = createFormSchema({
  cloud: s.number().required(),
  region: s.string().required(),
  awsDetails: s.object(awsDetails),
})

type SetupCloud = InferSchemaType<typeof projectDetail>

const regions: SelectOption[] = getRegionsWithIcons(Cloud.aws)

const logs: LogLine[] = [
  {
    id: '1',
    timestamp: '2023-12-01 10:00:00',
    level: 'info',
    message: 'Application started',
  },
]

export default function SetupProject() {
  const { state: projectId }: { state: number | undefined } = useLocation()
  const formHooks = useForm<SetupCloud>()
  const register = registerFunc(formHooks.register, projectDetail)

  function handleSubmit(data: SetupCloud) {
    console.log(data)
    toast.success('Details Submitted Successfully')
    throw new Error('testing')
  }

  if (projectId == null) return <Navigate to="/" replace />

  return (
    <ProjectShell title="Setup Cluster" step={2} maxWidth={1000}>
      <Form className="mb-4 flex flex-col gap-6" hooks={formHooks} handleSubmit={handleSubmit} schema={projectDetail}>
        <div className="flex gap-4">
          <Select<SetupCloud> name="cloud" label="Cloud Platform" options={platforms} wrapClass="w-1/2" />
          <Select<SetupCloud> name="region" label="Region:" options={regions} wrapClass="w-1/2" />
        </div>

        <DependentField<SetupCloud>
          watch={[['cloud'], (cloud) => cloud == Cloud.aws]}
          fieldNames={['awsDetails.accessKey', 'awsDetails.secretKey']}
          render={() => (
            <div className="flex gap-4">
              <SecretInput label="Access Key ID" {...register('awsDetails.accessKey')} wrapClass="w-1/2" />
              <SecretInput label="Secret Key Id" {...register('awsDetails.secretKey')} wrapClass="w-1/2" />
            </div>
          )}
        />

        <SubmitButton className="w-full bg-primary-600 hover:bg-primary-700" title="Start Setup" />
      </Form>

      <LogViewer logs={logs} isLoading={false} />
    </ProjectShell>
  )
}
