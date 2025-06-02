// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { InferType, s } from 'core/form'

export const registryDetails = s.object({
  name: s.string(),
  type: s.string(),
  url: s.string(),
  private: s.boolean(),
  userName: s.string().optional(),
  token: s.string().optional(),
})

export type RegistryDetails = InferType<typeof registryDetails>

export interface RegistryListing {
  id: string
  name: string
  type: string
  private: boolean
}
