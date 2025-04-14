// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { wait } from 'core/utils'
import { EnvDetail } from './environment-detail'

export type EnvironmentType = 'production' | 'staging' | 'development'

export interface EnvironmentVariable {
  key: string
  value: string
  isSecret: boolean
}

export interface Environment {
  id: string
  name: string
  // eslint-disable-next-line -- Fixes type compatibility with form type, where type is string
  type: EnvironmentType | string
  variables: EnvironmentVariable[]
  updatedAt: string
}

export const allEnvironmentKey = ['environment']

export function environmentKey(id: string) {
  return ['environment', id]
}

// Mock API functions - replace with real API calls in production
const mockEnvironments: Environment[] = [
  {
    id: '1',
    name: 'production',
    type: 'production',
    updatedAt: new Date().toISOString(),
    variables: [
      { key: 'API_URL', value: 'https://api.example.com', isSecret: false },
      { key: 'DB_PASSWORD', value: '288297939', isSecret: true },
      { key: 'LOG_LEVEL', value: 'info', isSecret: false },
    ],
  },
  {
    id: '2',
    name: 'staging',
    type: 'staging',
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
    variables: [
      { key: 'API_URL', value: 'https://staging.api.example.com', isSecret: false },
      { key: 'DB_PASSWORD', value: '288297939', isSecret: true },
      { key: 'LOG_LEVEL', value: 'debug', isSecret: false },
    ],
  },
]

export async function fetchEnvironments(): Promise<Environment[]> {
  await wait(800)
  return mockEnvironments
}

export async function fetchEnvironment(id: string): Promise<Environment> {
  await wait(800)
  const env = mockEnvironments.find((e) => e.id === id)
  if (!env) throw new Error('Environment not found')
  return env
}

export async function createEnvironment(data: EnvDetail): Promise<Environment> {
  await wait(800)
  const newEnv: Environment = {
    ...data,
    id: Date.now().toString(),
    updatedAt: new Date().toISOString(),
  }
  mockEnvironments.push(newEnv)
  return newEnv
}

export async function updateEnvironment(id: string, data: EnvDetail): Promise<Environment> {
  await wait(800)
  const index = mockEnvironments.findIndex((e) => e.id === id)
  if (index === -1) throw new Error('Environment not found')

  const updatedEnv: Environment = {
    ...data,
    id,
    updatedAt: new Date().toISOString(),
  }

  mockEnvironments[index] = updatedEnv
  return updatedEnv
}
