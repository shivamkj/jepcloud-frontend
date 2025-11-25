// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { UseFormReturn, useWatch } from 'fe/ui/form'
import { DependentField } from 'fe/ui/inputs/dependent-field'
import { SecretInput } from 'fe/ui/inputs/secret-input'
import { DomainData } from '../new-domain'

interface Props {
  formHook: UseFormReturn<DomainData>
}

export function DNSCredInput({ formHook }: Props) {
  const dnsProvider = useWatch({ control: formHook.control, name: 'provider' })
  const { register } = formHook

  return (
    <>
      <DependentField<DomainData>
        watch={[[], (_) => dnsProvider == 1]}
        fieldNames={['cloudflare.zoneId', 'cloudflare.apiToken']}
        render={() => (
          <>
            <SecretInput label="Zone ID" {...register('cloudflare.zoneId')} />
            <SecretInput label="API Token" {...register('cloudflare.apiToken')} />
          </>
        )}
      />

      <DependentField<DomainData>
        watch={[[], (_) => dnsProvider == 2]}
        fieldNames={['route53.zoneId', 'route53.accessKey', 'route53.secretKey']}
        render={() => (
          <>
            <SecretInput label="Zone ID" {...register('route53.zoneId')} />
            <SecretInput label="Secret Access Key" {...register('route53.secretKey')} />
            <SecretInput label="Secret Access Key" {...register('route53.secretKey')} />
          </>
        )}
      />
    </>
  )
}
