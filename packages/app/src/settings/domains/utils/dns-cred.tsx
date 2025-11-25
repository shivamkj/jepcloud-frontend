// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { DnsProvider } from 'app/shared/data/providers'
import { UseFormRegister } from 'fe/ui/form'
import { DependentField } from 'fe/ui/inputs/dependent-field'
import { SecretInput } from 'fe/ui/inputs/secret-input'
import { DomainData } from '../new-domain'

export function DNSCredInput(provider: number, register: UseFormRegister<DomainData>) {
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
