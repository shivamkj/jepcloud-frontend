// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { domainProvider } from 'app/shared/enums'
import { InferType, s, useForm } from 'fe/core/form'
import { Form, SubmitButton } from 'fe/core/form/components'
import { Earth } from 'fe/icons/lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from 'fe/ui/basic/card'
import { Input } from 'fe/ui/inputs/input'
import { Select } from 'fe/ui/inputs/select'
import { DNSCredInput } from './utils/dns-cred-input'
import { createDomain } from './utils/query'

const route53Cred = s.object({
  zoneId: s.string(),
  accessKey: s.string(),
  secretKey: s.string()
})

const cloudflareCred = s.object({
  zoneId: s.string(),
  apiToken: s.string()
})

const domainData = s.object({
  name: s.string(),
  provider: s.number(),
  email: s.string(),
  route53: route53Cred,
  cloudflare: cloudflareCred
})

export type DomainData = InferType<typeof domainData>

const dnsProvidersOptions = [
  { label: 'Cloudflare', value: domainProvider.cloudflare },
  { label: 'Route 53', value: domainProvider.route53 }
]

export default function NewDomainForm() {
  const formCtx = useForm<DomainData>(domainData)
  const { register } = formCtx.hooks

  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Earth className="mr-2 size-5" />
          Add New Domain
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form handleSubmit={createDomain} ctx={formCtx} className="space-y-4">
          <Input label="Domain name" placeholder="example.com" {...register('name')} />

          <Select<DomainData>
            name="provider"
            options={dnsProvidersOptions}
            label="DNS Provider"
            placeholder="Ex. - Cloudflare, Route 53"
          />

          <Input label="Email for Issuing SSL/TLS Cert" placeholder="admin@company.com" {...register('email')} />

          <DNSCredInput formHook={formCtx.hooks} />

          <SubmitButton>Add Domain</SubmitButton>
        </Form>
      </CardContent>
    </Card>
  )
}
