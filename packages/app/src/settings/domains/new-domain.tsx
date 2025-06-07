// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/core/route-paths'
import { Form, InferType, registerFunc, s, SubmitButton, useForm } from 'core/form'
import { queryClient, useMutation } from 'core/react-query'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { Earth } from 'icons/lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from 'ui/basic/card'
import { SubmitHandler } from 'ui/form'
import { Input } from 'ui/inputs/input'
import { Select } from 'ui/inputs/select'
import { DNSCredInput } from './utils/dns-cred-input'
import { allDomainKey, createDomain } from './utils/query'

const route53Cred = s.object({
  zoneId: s.string(),
  accessKey: s.string(),
  secretKey: s.string(),
})

const cloudflareCred = s.object({
  zoneId: s.string(),
  apiToken: s.string(),
})

export const domainData = s.object({
  name: s.string(),
  provider: s.number(),
  route53: route53Cred,
  cloudflare: cloudflareCred,
})

export type DomainData = InferType<typeof domainData>

const dnsProvidersOptions = [
  { label: 'Cloudflare', value: 1 },
  { label: 'Route 53', value: 2 },
]

export default function NewDomainForm() {
  const formHook = useForm<DomainData>()
  const register = registerFunc(formHook.register, domainData)

  const createTeamMutation = useMutation({
    mutationFn: createDomain,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: allDomainKey })
      toast.success('Domain added successfully', { id: 'd583' })
      navigate(routes.domains)
    },
  })

  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Earth className="mr-2 size-5" />
          Add New Domain
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form
          handleSubmit={createTeamMutation.mutate as SubmitHandler<DomainData>}
          schema={domainData}
          hooks={formHook}
          className="space-y-4">
          <Input label="Domain name" placeholder="example.com" {...register('name')} />

          <Select<DomainData>
            name="provider"
            options={dnsProvidersOptions}
            label="DNS Provider"
            placeholder="Ex. - Cloudflare, Route 53"
          />

          <DNSCredInput formHook={formHook} register={register} />

          <SubmitButton>Add Domain</SubmitButton>
        </Form>
      </CardContent>
    </Card>
  )
}
