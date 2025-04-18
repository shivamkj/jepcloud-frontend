// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { InferType, s } from 'core/form'

const envVars = s.object({
  key: s.string(),
  value: s.string(),
  isSecret: s.boolean(),
})

export type EnvVariable = InferType<typeof envVars>

export const envDetail = s.object({
  name: s.string(),
  isProd: s.boolean().optional(),
  variables: s.array(envVars).optional(),
})

export type EnvDetail = InferType<typeof envDetail>

export interface Environment extends EnvDetail {
  id: string
  updatedAt: string
}
