// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { envInput } from 'app/env-vars/env-input/schema'
import { InferType, s } from 'core/form'
import { proxyType } from './service'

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
  tag: s.string(),
  // other details
  visible: s.enum([1, 2]),
  proxy: s.enum([proxyType.loadBalancer, proxyType.host]),
  lb: s.number(),
  domain: s.string(),
  subDomain: s.string().optional(),
  path: s.string().optional(),
  port: s.number().minVal(1).maxVal(65535).asNumber(),
  healthPath: s.string(),
  buildCommand: s.string(),
  startCommand: s.string(),
  ...envInput.shape
})

export type Service = InferType<typeof serviceDetail>
