// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { getProjectApi, projectKey } from 'app/projects/components/query'
import { DomainList, domainSelectKey, selectSubdomains } from 'app/settings/domains/utils/query'
import { apiUrl } from 'app/shared/helpers'
import { routes } from 'app/shared/route-paths'
import { AsyncSelect } from 'core/components/async-select'
import { Form, InferType, s, SubmitButton, useForm } from 'core/form'
import { RenderQueryPage, useQuery } from 'core/react-query'
import { post } from 'core/request'
import { navigate } from 'core/routing'
import { getProjectId } from 'core/routing/custom-utils'
import { toast } from 'core/toast-manager'
import { RrDatabase } from 'icons/rr/fi-rr-database'
import { Card, CardContent, CardHeader, CardTitle } from 'ui/basic/card'
import { Input } from 'ui/inputs/input'

const lbData = s.object({
  name: s.string(),
  domain: s.number()
})

export type LbData = InferType<typeof lbData>

export default function NewLoadBalancer() {
  const projectId = getProjectId()
  const queryResult = useQuery({ queryKey: projectKey(projectId), queryFn: () => getProjectApi() })
  const formCtx = useForm<LbData>(lbData)
  const { register } = formCtx.hooks

  async function handleSubmit(data: LbData) {
    await post<number>(`${apiUrl}/lb`, {
      name: data.name,
      domain: data.domain,
      projectId,
      cloud: queryResult.data!.cloud
    })
    navigate(routes.loadBalancers, { replace: true })
    toast.success('Load Balancer creation started', {
      description: 'It takes 5-10 for load balancer to provision, please wait till that time'
    })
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

              <AsyncSelect<LbData, DomainList[]>
                label="Select Domain"
                name="domain"
                queryOptions={{ queryKey: domainSelectKey, queryFn: selectSubdomains }}
                optionsMapper={(d) => d.map((d) => ({ value: d.id, label: d.name }))}
              />

              <SubmitButton>Create Load Balancer</SubmitButton>
            </Form>
          </CardContent>
        </Card>
      )}
    />
  )
}
