// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { envInput } from 'app/env-vars/env-input/schema'
import { apiUrl } from 'app/shared/helpers'
import { InferType, s } from 'core/form'
import { get } from 'core/request'
import { SelectOption } from 'ui/inputs/select'
import { serviceLanguage } from './service'

const selectedInstance = s.object({
  id: s.number(),
  name: s.string()
})

export type SelectedInstance = InferType<typeof selectedInstance>

export const serviceDetail = s.object({
  name: s.string(),
  env: s.string(),
  instance: selectedInstance,
  source: s.enum([1, 2]),
  // git repo details
  lang: s.string(),
  branch: s.string(),
  rootDir: s.string().optional(),
  // container repo details
  repo: s.number(),
  image: s.string(),
  // other details
  visible: s.enum([1, 2]),
  proxy: s.enum([1, 2]),
  healthPath: s.string(),
  buildCommand: s.string(),
  startCommand: s.string(),
  ...envInput.shape
})

export type Service = InferType<typeof serviceDetail>

export async function getEnvOptions() {
  const subDomains = await get<{ id: string; name: string }[]>(`${apiUrl}/s-env`)
  return subDomains.map((d) => ({ label: d.name, value: d.id }))
}

export const langOptions = [
  {
    label: 'Javascript/NodeJs',
    value: serviceLanguage.Javascript
  },
  {
    label: 'Python',
    value: serviceLanguage.Python
  },
  {
    label: 'Ruby',
    value: serviceLanguage.Ruby
  },
  {
    label: 'Golang',
    value: serviceLanguage.GoLang
  }
] as SelectOption[]
