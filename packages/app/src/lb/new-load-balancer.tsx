// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { DomainList } from 'app/settings/domains/utils/query'
import { apiUrl, getProjectDetails } from 'app/shared/helpers'
import { getSelectDomain } from 'app/shared/query-func'
import { lbList, selectDomain } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { AsyncSelect } from 'core/components/async-select'
import { InferType, s, useForm } from 'core/form'
import { Form, SubmitButton } from 'core/form/components'
import { queryClient } from 'core/react-query'
import { post } from 'core/request'
import { getProjectId, navigate } from 'core/routing'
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
  const project = getProjectDetails()
  const formCtx = useForm<LbData>(lbData)
  const { register } = formCtx.hooks

  async function handleSubmit(data: LbData) {
    await post<number>(`${apiUrl}/p/${getProjectId()}/lb`, {
      name: data.name,
      domain: data.domain,
      projectId,
      cloud: project.cloud
    })
    await queryClient.invalidateQueries({ queryKey: lbList() })
    navigate(routes.loadBalancers, { replace: true })
    toast.success('Load Balancer creation started', {
      description: 'It takes 5-10 for load balancer to provision, please wait till that time'
    })
  }

  return (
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
            queryOptions={{ queryKey: selectDomain(), queryFn: getSelectDomain }}
            optionsMapper={(d) => d.map((d) => ({ value: d.id, label: d.name }))}
          />

          <SubmitButton>Create Load Balancer</SubmitButton>
        </Form>
      </CardContent>
    </Card>
  )
}
