// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { getDomainDetails } from 'app/shared/query-func'
import { domainDetails } from 'app/shared/query-keys'
import { InferType, s, useForm } from 'fe/core/form'
import { Form } from 'fe/core/form/components'
import { queryClient, RenderQueryPage, useQuery } from 'fe/core/react-query'
import { useParams } from 'fe/core/routing'
import { Earth } from 'fe/icons/lucide-react'
import { Button } from 'fe/ui/basic/button'
import { Card, CardContent, CardHeader, CardTitle } from 'fe/ui/basic/card'
import { Input } from 'fe/ui/inputs/input'
import { Label } from 'fe/ui/inputs/label'
import { Switch } from 'fe/ui/inputs/switch'
import { LoadingSpinner } from 'fe/ui/notify/loading-spinner'
import { useState } from 'react'
import { createSubDomain } from './utils/query'

const subDomainData = s.object({
  name: s.string(),
  wildcard: s.boolean().optional()
})

export type SubDomainData = InferType<typeof subDomainData>

export default function NewSubDomainForm() {
  const { id } = useParams<{ id: string }>()

  const queryResult = useQuery({ queryKey: domainDetails(id), queryFn: getDomainDetails })
  const [isLoading, setLoading] = useState(false)
  const formCtx = useForm<SubDomainData>(subDomainData)
  const { register, formState } = formCtx.hooks

  async function handleSubmit(data: SubDomainData) {
    try {
      setLoading(true)
      await createSubDomain(id, data)
      await queryClient.invalidateQueries({ queryKey: domainDetails(id) })
    } finally {
      setLoading(false)
    }
  }

  return (
    <RenderQueryPage
      result={queryResult}
      render={(result) => (
        <Card className="mx-auto w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Earth className="mr-2 size-5" />
              Add New Sub Domain
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Form handleSubmit={handleSubmit} ctx={formCtx} className="space-y-4">
              <div>
                <Label>Sub Domain Name</Label>
                <div className="flex gap-2">
                  <Input placeholder="example.com" {...register('name')} wrapClass="flex-grow" />
                  <div className="flex items-center rounded border p-1 text-center">.{result.domain.name}</div>
                </div>
              </div>

              <div className="flex justify-between">
                <Label>Is WildCard Sub Domain</Label>
                <Switch {...register('wildcard')} />
              </div>

              <Button type="submit" disabled={formState.isSubmitting || formState.isSubmitSuccessful}>
                Add Sub Domain
              </Button>
            </Form>
            {isLoading && (
              <LoadingSpinner
                variant="overlay"
                size="xl"
                message="Please wait while we issue certificate for this domain, it may take 15-20 second"
              />
            )}
          </CardContent>
        </Card>
      )}
    />
  )
}
