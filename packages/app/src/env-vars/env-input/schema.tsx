// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { InferType, s } from 'core/form'

export const envVars = s.object({
  key: s.string(),
  value: s.string(),
  isSecret: s.boolean(),
})

export type EnvVariable = InferType<typeof envVars>

export const envInput = s.object({
  variables: s.array(envVars).optional(),
})

export type EnvInput = InferType<typeof envInput>
