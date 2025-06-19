// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { DnsProvider } from 'app/shared/data/providers'
import { InferType, s } from 'core/form'
import { UseFormRegister } from 'ui/form'
import { DependentField } from 'ui/inputs/dependent-field'
import { SecretInput } from 'ui/inputs/secret-input'

const route53Cred = s.object({
  zoneId: s.string(),
  accessKey: s.string(),
  secretKey: s.string(),
})

const cloudflareCred = s.object({
  zoneId: s.string(),
  apiToken: s.string(),
})

export const dnsCredentials = s.object({
  route53: route53Cred.optional(),
  cloudflare: cloudflareCred.optional(),
})

export type DNSCredentials = InferType<typeof dnsCredentials>

export function DNSCredInput(provider: number, register: UseFormRegister<any>) {
  return (
    <>
      <DependentField<any>
        watch={[[], (_) => provider == (DnsProvider.route53 as number)]}
        fieldNames={['route53.zoneId', 'route53.accessKey', 'route53.secretKey']}
        render={() => (
          <>
            <SecretInput label="Zone ID" {...register('route53.zoneId')} wrapClass="mb-2" />
            <div className="flex gap-4">
              <SecretInput label="Secret Access Key" {...register('route53.secretKey')} wrapClass="w-1/2" />
              <SecretInput label="Secret Access Key" {...register('route53.secretKey')} wrapClass="w-1/2" />
            </div>
          </>
        )}
      />

      <DependentField<any>
        watch={[[], (_) => provider == (DnsProvider.cf as number)]}
        fieldNames={['cloudflare.zoneId', 'cloudflare.apiToken']}
        render={() => (
          <div className="flex gap-4">
            <SecretInput label="Zone ID" {...register('cloudflare.zoneId')} wrapClass="w-1/2" />
            <SecretInput label="API Token" {...register('cloudflare.apiToken')} wrapClass="w-1/2" />
          </div>
        )}
      />
    </>
  )
}
