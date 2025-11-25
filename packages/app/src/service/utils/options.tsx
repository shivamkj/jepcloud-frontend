// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { serviceLanguage } from 'app/shared/enums'
import { SelectOption } from 'fe/ui/inputs/select'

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
