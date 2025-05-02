// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ProjectShell } from 'app/components/shell'
import { DnsProvider, dnsProviders } from 'app/utils/data/providers'
import { Form, InferType, registerFunc, s, SubmitButton, useForm } from 'core/form'
import { RenderQueryPage } from 'core/react-query'
import { Navigate, useLocation } from 'core/routing'
import { getFormContext, useWatch } from 'ui/form'
import { DependentField } from 'ui/inputs/dependent-field'
import { RadioCheckBox, RadioGroup } from 'ui/inputs/radio'
import { SecretInput } from 'ui/inputs/secret-input'
import { Select } from 'ui/inputs/select'
import { Separator } from 'ui/utils/separator'
import { cloudCredentials, CloudCredInput } from './components/cloud-cred'
import { dnsCredentials, DNSCredInput } from './components/dns-cred'
import { getProject } from './components/query'

const enum DomainType {
  jepcloud = 1,
  custom = 2,
}

const completeStepForm = s.object({
  dnsProvider: s.enum([DnsProvider.cf, DnsProvider.route53]),
  domainType: s.enum([DomainType.jepcloud, DomainType.custom]),
  password: s.string(),
  confirmPassword: s.string(),
  ...cloudCredentials.shape,
  ...dnsCredentials.shape,
})

type CompleteStep = InferType<typeof completeStepForm>

export default function CompleteSetup() {
  const { state: projectId }: { state: number | undefined } = useLocation()
  if (projectId == null) return <Navigate to="/" replace />

  const formHooks = useForm<CompleteStep>()
  const register = registerFunc(formHooks.register, completeStepForm)

  const queryResult = getProject(projectId)

  function handleSubmit(data: CompleteStep) {
    console.log(data)
  }

  return (
    <ProjectShell title="Complete Setup" step={4} maxWidth={1000}>
      <RenderQueryPage
        result={queryResult}
        render={({ cloud }) => (
          <Form hooks={formHooks} handleSubmit={handleSubmit} schema={completeStepForm} className="space-y-6">
            <FormBlock title="Cloud Credentials">{CloudCredInput(cloud, register)}</FormBlock>

            <FormBlock title="Root Password">
              <div className="grid grid-cols-2 items-center gap-2">
                <SecretInput label="Password" placeholder="Password" {...register('password')} />
                <SecretInput label="Confirm Password" placeholder="Password" {...register('confirmPassword')} />
              </div>
            </FormBlock>

            <FormBlock title="Primary Domain">
              <RadioGroup className="mb-2 flex flex-row gap-2">
                <RadioCheckBox
                  value={DomainType.jepcloud}
                  {...register('domainType')}
                  className="w-1/2"
                  label="Jepcloud Domain"
                />
                <RadioCheckBox
                  value={DomainType.custom}
                  {...register('domainType')}
                  className="w-1/2"
                  label="Custom Domain"
                />
              </RadioGroup>

              <DependentField<CompleteStep>
                watch={[['domainType'], (v) => v == DomainType.custom]}
                fieldNames={['dnsProvider']}
                render={() => <Select<CompleteStep> name="dnsProvider" options={dnsProviders} wrapClass="mb-2" />}
              />

              <CustomDomainInput />
            </FormBlock>

            <SubmitButton className="my-4 w-full bg-primary-600 hover:bg-primary-700" title="Submit" />
          </Form>
        )}
      />
    </ProjectShell>
  )
}

function CustomDomainInput() {
  const { formHook } = getFormContext<CompleteStep>()
  const dnsProvider = useWatch({ control: formHook.control, name: 'dnsProvider' })

  return DNSCredInput(dnsProvider as number, formHook.register)
}

function FormBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h5 className="py-1 text-xs uppercase text-gray-900">{title}</h5>
      <Separator className="mb-2" />
      {children}
    </div>
  )
}
