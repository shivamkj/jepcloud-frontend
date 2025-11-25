// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { DomainList } from 'app/settings/domains/utils/query'
import { apiUrl, getProjectDetails } from 'app/shared/helpers'
import { getSelectDomain } from 'app/shared/query-func'
import { lbList, selectDomain } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { AsyncSelect } from 'fe/core/components/async-select'
import { InferType, s, useForm } from 'fe/core/form'
import { Form, SubmitButton } from 'fe/core/form/components'
import { queryClient } from 'fe/core/react-query'
import { post } from 'fe/core/request'
import { getProjectId, navigate } from 'fe/core/routing'
import { toast } from 'fe/core/toast-manager'
import { RrDatabase } from 'fe/icons/rr/fi-rr-database'
import { Card, CardContent, CardHeader, CardTitle } from 'fe/ui/basic/card'
import { Input } from 'fe/ui/inputs/input'

const lbData = s.object({
  name: s.string(),
  subDomain: s.number()
})

export type LbData = InferType<typeof lbData>

export default function NewLoadBalancer() {
  const projectId = getProjectId()
  const project = getProjectDetails()
  const formCtx = useForm<LbData>(lbData)
  const { register } = formCtx.hooks

  async function handleSubmit(data: LbData) {
    await post<number>(`${apiUrl}/p/${getProjectId()}/lb`, {
      ...data,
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
            name="subDomain"
            queryOptions={{ queryKey: selectDomain(), queryFn: getSelectDomain }}
            optionsMapper={(d) => d.map((d) => ({ value: d.id, label: d.name }))}
          />

          <SubmitButton>Create Load Balancer</SubmitButton>
        </Form>
      </CardContent>
    </Card>
  )
}
