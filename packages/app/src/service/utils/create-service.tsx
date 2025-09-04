// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { envInput } from 'app/env-vars/env-input/schema'
import { proxyType } from 'app/shared/enums'
import { InferType, s } from 'core/form'

const selectedInstance = s.object({
  id: s.number(),
  name: s.string()
})

export type SelectedInstance = InferType<typeof selectedInstance>

const networkDetails = s.object({
  visible: s.enum([1, 2]),
  proxy: s.enum([proxyType.loadBalancer, proxyType.host]),
  loadBalancer: s.number(),
  domain: s.string(),
  subDomain: s.string().optional(),
  path: s.string().optional(),
  port: s.number(),
  healthPath: s.string()
})

export const serviceDetail = s.object({
  name: s.string(),
  env: s.object({
    id: s.number(),
    name: s.string(),
    prod: s.boolean().optional()
  }),
  instance: selectedInstance,
  source: s.enum([1, 2]),
  // git repo details
  lang: s.string(),
  gitAccount: s.object({
    id: s.number(),
    accountName: s.string(),
    providerId: s.number()
  }),
  repoName: s.string(),
  branch: s.string(),
  rootDir: s.string().optional(),
  // container repo details
  repo: s.number(),
  image: s.string(),
  tag: s.string(),
  // other details
  buildCommand: s.string(),
  startCommand: s.string(),
  network: s.array(networkDetails),
  ...envInput.shape
})

export type Service = InferType<typeof serviceDetail>
