// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ProjectShell } from 'app/components/shell'
import { Form, InferType, registerFunc, s, SubmitButton, useForm } from 'core/form'
import { RenderQueryPage } from 'core/react-query'
import { Navigate, useLocation } from 'core/routing'
import { RadioCheckBox, RadioGroup } from 'ui/inputs/radio'
import { SecretInput } from 'ui/inputs/secret-input'
import { SelectRaw } from 'ui/inputs/select'
import { Separator } from 'ui/utils/separator'
import { cloudCredentials, CloudCredInput } from './components/aws-cred'
import { getProject } from './components/query'

const completeStepForm = s.object({})

// eslint-disable-next-line @typescript-eslint/no-misused-spread
const completeStep = { ...completeStepForm, ...cloudCredentials }
type CompleteStep = InferType<typeof completeStep>

export default function CompleteSetup() {
  const { state: projectId }: { state: number | undefined } = useLocation()
  if (projectId == null) return <Navigate to="/" replace />

  const formHooks = useForm<CompleteStep>()
  const register = registerFunc(formHooks.register, completeStep)

  const queryResult = getProject(projectId)

  function handleSubmit(data: CompleteStep) {
    console.log(data)
  }

  return (
    <ProjectShell title="Complete Setup" step={4} maxWidth={1000}>
      <RenderQueryPage
        result={queryResult}
        render={({ cloud }) => (
          <Form hooks={formHooks} handleSubmit={handleSubmit} schema={completeStep} className="space-y-6">
            <FormBlock title="Cloud Credentials">{CloudCredInput(cloud, register)}</FormBlock>

            <FormBlock title="Root Password">
              <div className="grid grid-cols-2 items-center gap-2">
                <SecretInput label="Password" placeholder="Password" />
                <SecretInput label="Confirm Password" placeholder="Password" />
              </div>
            </FormBlock>

            {/* <div className="grid grid-cols-2 items-center gap-2">
              <Input label="Root Passowrd" placeholder="Password" />
              <Input label="Confirm Root Passowrd" placeholder="Password" />
            </div> */}

            <FormBlock title="Primary Domain">
              <RadioGroup className="mb-2 flex flex-row gap-2">
                <RadioCheckBox value="option1" className="w-1/2" name="example" label="Jepcloud Domain" />
                <RadioCheckBox value="option2" className="w-1/2" name="example" label="Custom Domain" />
              </RadioGroup>
              <SelectRaw
                options={[
                  { value: 0, label: 'Cloudflare' },
                  { value: 1, label: 'Namecheap' },
                ]}
              />
            </FormBlock>

            {/* <SelectRaw
              options={[
                { value: 0, label: 'Cloudflare' },
                { value: 1, label: 'Namecheap' },
              ]}
            /> */}

            <SubmitButton className="my-4 w-full bg-primary-600 hover:bg-primary-700" title="Submit" />
          </Form>
        )}
      />
    </ProjectShell>
  )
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
