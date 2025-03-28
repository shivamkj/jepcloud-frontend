// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/utils/constants'
import { Form, registerFunc, SubmitButton, useForm } from 'core/form'
import { post } from 'core/request'
import { toast } from 'core/toast-manager'
import { RrCorporateAlt } from 'icons/rr/fi-rr-corporate-alt'
import { RrUser } from 'icons/rr/fi-rr-user'
import { Checkbox } from 'ui/inputs/checkbox'
import { DependentField } from 'ui/inputs/dependent-field'
import { InputError } from 'ui/inputs/error'
import { Input } from 'ui/inputs/input'
import { RadioBtn, RadioGroup } from 'ui/inputs/radio'
import { createFormSchema, InferSchemaType, s } from 'ui/inputs/schema'
import { Select } from 'ui/inputs/select'
import { TermsAndConditions } from '../auth/components/terms-and-conditions'
import { allCountries } from './components/countries'
import { nextStep } from './components/onbording-step'
import { OnboardingShell } from './components/shell'

const enum Category {
  business,
  personal,
}

const accountDetail = createFormSchema({
  category: s.number().required('Please select your category').min(0).max(1),
  businessName: s.string().required(),
  address: s.string().required(),
  city: s.string().required(),
  state: s.string().required(),
  pinCode: s.string().required(),
  countryCode: s.string().required(),
  terms: s.boolean().required('Please accept terms & conditions'),
})

type AccountDetail = InferSchemaType<typeof accountDetail>

const countries = allCountries.map((c) => ({ value: c.code, label: `${c.flag} ${c.name}` }))

export default function AccountDetails() {
  const formHooks = useForm<AccountDetail>()
  const register = registerFunc(formHooks.register, accountDetail)

  async function handleSubmit(data: AccountDetail) {
    data.category = parseInt(data.category as unknown as string)
    await post(`${apiUrl}/onboard/account`, data)
    toast.success('Details Submitted Successfully')
    nextStep()
  }

  return (
    <OnboardingShell title="Account Details" step={2}>
      <Form className="flex flex-col gap-6" hooks={formHooks} handleSubmit={handleSubmit} schema={accountDetail}>
        <div>
          <RadioGroup className="grid grid-cols-2 gap-2">
            <RadioBtn
              value={Category.business}
              label="Business"
              icon={<RrCorporateAlt className="size-4" />}
              {...register('category')}
            />
            <RadioBtn
              value={Category.personal}
              label="Personal"
              icon={<RrUser className="size-4" />}
              {...register('category')}
            />
          </RadioGroup>
          <InputError name="category" />
        </div>

        <DependentField<AccountDetail>
          watch={[['category'], (category) => category == Category.business]}
          fieldNames={['businessName']}
          render={() => <Input label="Company Name" placeholder="Techie Pvt Ltd" {...register('businessName')} />}
        />

        <Input label="Address (House/Flat No., Street)" placeholder="Delhi" {...register('address')} />

        <div className="grid grid-cols-2 gap-2">
          <Select<AccountDetail>
            label="Country"
            placeholder="Select your Country"
            options={countries}
            maxHeight="400px"
            name="countryCode"
          />
          <Input label="City" placeholder="New Delhi" {...register('city')} />
        </div>

        <div className="flex gap-2">
          <Input label="State/Region" placeholder="Punjab" {...register('state')} />
          <Input label="Postal Code" placeholder="110019" {...register('pinCode')} />
        </div>

        <div className="gap-y-4">
          <div className="flex items-center gap-x-2">
            <Checkbox {...register('terms')} />
            <TermsAndConditions />
          </div>
          <InputError name="terms" />
        </div>

        <SubmitButton className="w-full bg-primary-600 hover:bg-primary-700" title="Submit" />
      </Form>
    </OnboardingShell>
  )
}
