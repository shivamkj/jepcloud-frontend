// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/shared/helpers'
import { get } from 'core/request'
import { SelectOption } from 'ui/inputs/select'
import { proxyType, serviceLanguage } from './service'

export interface EnvOptions {
  id: string
  name: string
}

export function getEnvOptions() {
  return get<EnvOptions[]>(`${apiUrl}/s-env`)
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

export const proxyOptions = [
  { label: 'Load Balancer', value: proxyType.loadBalancer },
  { label: 'Same host nginx', value: proxyType.host }
]
