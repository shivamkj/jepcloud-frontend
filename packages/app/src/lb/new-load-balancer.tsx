// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { getProject } from 'app/projects/components/query'
import { allDomainKey, selectSubdomains } from 'app/settings/domains/utils/query'
import { AsyncSelect } from 'core/components/async-select'
import { Form, InferType, s, SubmitButton, useForm } from 'core/form'
import { RenderQueryPage } from 'core/react-query'
import { getProjectId } from 'core/routing/custom_utils'
import { wait } from 'core/utils'
import { RrDatabase } from 'icons/rr/fi-rr-database'
import { Card, CardContent, CardHeader, CardTitle } from 'ui/basic/card'
import { Input } from 'ui/inputs/input'

const lbData = s.object({
  name: s.string(),
  domain: s.string()
})

export type LbData = InferType<typeof lbData>

export default function NewLoadBalancer() {
  const projectId = getProjectId()
  const queryResult = getProject(projectId)
  const formCtx = useForm<LbData>(lbData)
  const { register } = formCtx.hooks

  async function handleSubmit(data: LbData) {
    await wait(800)
    console.log(data)
  }

  return (
    <RenderQueryPage
      result={queryResult}
      render={(_) => (
        <Card className="mx-auto w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center">
              <RrDatabase className="mr-2 size-5" />
              Create New Load Balancer
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Form handleSubmit={handleSubmit} ctx={formCtx} className="space-y-4">
              <Input label="Load Balancer Name" {...register('name')} />

              <AsyncSelect<LbData>
                label="Select Subdomain"
                name="domain"
                queryFn={selectSubdomains}
                queryKey={allDomainKey}
              />

              <SubmitButton>Create Load Balancer</SubmitButton>
            </Form>
          </CardContent>
        </Card>
      )}
    />
  )
}
