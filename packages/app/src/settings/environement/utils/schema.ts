// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { envInput } from 'app/env-vars/env-input/schema'
import { InferType, s } from 'core/form'

export const allEnvironmentKey = ['environment']
export const selectEnvKey = ['environment', 'select']

export function environmentKey(id: number) {
  return ['environment', id]
}

export const envDetail = s.object({
  name: s.string(),
  prod: s.boolean().optional(),
  ...envInput.shape
})

export type EnvDetail = InferType<typeof envDetail>

export interface EnvListing {
  id: number
  name: string
  prod?: boolean
}
