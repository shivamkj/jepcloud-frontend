// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { envInput } from 'app/env-vars/env-vars-form/schema'
import { InferType, s } from 'core/form'

export const envDetail = s.object({
  name: s.string(),
  isProd: s.boolean().optional(),
  ...envInput.shape,
})

export type EnvDetail = InferType<typeof envDetail>

export interface EnvListing {
  id: string
  name: string
  isProd?: boolean
  updatedAt: string
}
