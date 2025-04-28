// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Cloud } from 'app/utils/data/cloud-providers'
import { Form, InferType, registerFunc, s, SubmitButton } from 'core/form'
import { UseFormRegister, UseFormReturn } from 'ui/form'
import { DependentField } from 'ui/inputs/dependent-field'
import { SecretInput } from 'ui/inputs/secret-input'

const awsCred = s.object({
  accessKey: s.string(),
  secretKey: s.string(),
})

export const cloudCredentials = s.object({
  aws: awsCred.optional(),
})

export type CloudCredentials = InferType<typeof cloudCredentials>

interface Props {
  formHooks: UseFormReturn<CloudCredentials>
  handleSubmit: (data: CloudCredentials) => Promise<void>
  cloud: number
  submitTitle: string
}

export function CredentialsForm({ formHooks, handleSubmit, cloud, submitTitle }: Props) {
  const register = registerFunc(formHooks.register, cloudCredentials)

  return (
    <Form className="mb-4 flex flex-col gap-6" hooks={formHooks} handleSubmit={handleSubmit} schema={cloudCredentials}>
      {CloudCredInput(cloud, register)}

      <SubmitButton className="w-full bg-primary-600 hover:bg-primary-700" title={submitTitle} />
    </Form>
  )
}

export function CloudCredInput(cloud: number, register: UseFormRegister<CloudCredentials>) {
  return (
    <DependentField<CloudCredentials>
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
