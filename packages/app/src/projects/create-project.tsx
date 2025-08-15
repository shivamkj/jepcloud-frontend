// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { countriesOptions } from 'app/shared/data/countries'
import { apiUrl } from 'app/shared/helpers'
import { routes } from 'app/shared/route-paths'
import { TermsAndConditions } from 'auth/components/terms-and-conditions'
import { InferType, s, useForm } from 'core/form'
import { Form, SubmitButton } from 'core/form/components'
import { updateListItem } from 'core/react-query'
import { post } from 'core/request'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { RrCorporateAlt } from 'icons/rr/fi-rr-corporate-alt'
import { RrUser } from 'icons/rr/fi-rr-user'
import { Checkbox } from 'ui/inputs/checkbox'
import { DependentField } from 'ui/inputs/dependent-field'
import { InputError } from 'ui/inputs/error'
import { Input } from 'ui/inputs/input'
import { RadioBtn, RadioGroup } from 'ui/inputs/radio'
import { Select } from 'ui/inputs/select'
import { projectKey } from './components/query'
import { ProjectShell } from './components/shell'
import { Project } from './components/utils'

const enum Category {
  business,
  personal
}

const projectDetail = s.object({
  name: s.string(),
  description: s.string().optional(),
  category: s.enum([Category.business, Category.personal]).requiredMsg('Please select your category'),
  businessName: s.string(),
  countryCode: s.string(),
  city: s.string(),
  terms: s.boolean().requiredMsg('Please accept terms & conditions')
})

type ProjectDetail = InferType<typeof projectDetail>

export default function CreateProject() {
  const formCtx = useForm<ProjectDetail>(projectDetail)
  const { register } = formCtx.hooks

  async function handleSubmit(data: ProjectDetail) {
    const id = await post<number>(`${apiUrl}/project`, data)
    toast.success('Project Created Successfully')

    // Add item to cache list and navigate to next page
    const status = 1
    const newProject = { id, description: data.description, name: data.name, status }
    await updateListItem<Project>(projectKey(id), (_) => newProject)
    navigate(routes.configureCluster, { replace: true, state: id })
  }

  return (
    <ProjectShell title="Project Details" step={1}>
      <Form className="flex flex-col gap-6" ctx={formCtx} handleSubmit={handleSubmit}>
        <Input label="Project Name" {...register('name')} />
        <Input label="Description" {...register('description')} />

        <div>
          <RadioGroup className="grid grid-cols-2 gap-2">
            <RadioBtn value={Category.business} {...register('category')}>
              <RrCorporateAlt className="size-4" /> Business
            </RadioBtn>
            <RadioBtn value={Category.personal} {...register('category')}>
              <RrUser className="size-4" /> Personal
            </RadioBtn>
          </RadioGroup>
          <InputError<ProjectDetail> name="category" />
        </div>

        <DependentField<ProjectDetail>
          watch={[['category'], (category) => category == Category.business]}
          fieldNames={['businessName']}
          render={() => <Input label="Company Name" placeholder="Techie Pvt Ltd" {...register('businessName')} />}
        />

        <div className="grid grid-cols-2 gap-2">
          <Select<ProjectDetail>
            label="Country"
            placeholder="Select your Country"
            options={countriesOptions}
            maxHeight="400px"
            name="countryCode"
          />
          <Input label="City" placeholder="New Delhi" {...register('city')} />
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-x-2">
            <Checkbox {...register('terms')} />
            <TermsAndConditions />
          </div>
          <InputError<ProjectDetail> name="terms" />
        </div>

        <SubmitButton className="w-full bg-primary-600 hover:bg-primary-700" title="Next" />
      </Form>
    </ProjectShell>
  )
}
