// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Cloud } from 'app/shared/data/providers'
import { Form, SubmitButton } from 'fe/core/form/components'
import { FormContextData, UseFormRegister } from 'fe/ui/form'
import { DependentField } from 'fe/ui/inputs/dependent-field'
import { SecretInput } from 'fe/ui/inputs/secret-input'
import { CloudCredentials } from './utils'

interface Props {
  formCtx: FormContextData<CloudCredentials>
  handleSubmit: (data: CloudCredentials) => Promise<void>
  cloud: number
  submitTitle: string
}

export function CredentialsForm({ formCtx, handleSubmit, cloud, submitTitle }: Props) {
  return (
    <Form className="mb-4 flex flex-col gap-6" ctx={formCtx} handleSubmit={handleSubmit}>
      {CloudCredInput(cloud, formCtx.hooks.register)}

      <SubmitButton className="bg-primary-600 hover:bg-primary-700 w-full" title={submitTitle} />
    </Form>
  )
}

export function CloudCredInput(cloud: number, register: UseFormRegister<any>) {
  return (
    <DependentField<any>
      watch={[[], (_) => cloud == (Cloud.aws as number)]}
      fieldNames={['aws.accessKey', 'aws.secretKey']}
      render={() => (
        <div className="flex gap-4">
          <SecretInput label="Access Key ID" {...register('aws.accessKey')} wrapClass="w-1/2" />
          <SecretInput label="Secret Access Key" {...register('aws.secretKey')} wrapClass="w-1/2" />
        </div>
      )}
    />
  )
}
