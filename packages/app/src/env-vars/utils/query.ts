// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { QueryFunctionContext } from 'fe/core/react-query'
import { wait } from 'fe/core/utils'

export interface EnvVariableGroup {
  id: string
  name: string
  environments: string[]
  variablesCount: number
  updatedAt: string
}

export interface EnvVariable {
  varId: string
  key: string
  values: EnvVariableValue[]
  isSecret: boolean
}

interface EnvVariableValue {
  value: string
  environments: string[] // Array of environment IDs this value applies to
}

export async function getEnvVarGroup(_: QueryFunctionContext) {
  await wait(500)

  // Mock API call
  return [
    {
      varId: '1',
      key: 'DATABASE_URL',
      values: [
        { value: 'postgres://prod-db', environments: ['prod'] },
        { value: 'postgres://staging-dev-db', environments: ['staging', 'dev'] }
      ],
      isSecret: true
    },
    {
      varId: '2',
      key: 'API_KEY',
      values: [{ value: 'shared-api-key', environments: ['prod', 'staging', 'dev'] }],
      isSecret: true
    }
  ] as EnvVariable[]
}

// Mock API function - replace with actual API call
export async function getEnvVarGroupList(_: QueryFunctionContext): Promise<EnvVariableGroup[]> {
  await wait(500)

  return [
    {
      id: '1',
      name: 'API Service',
      environments: ['development', 'staging', 'production'],
      variablesCount: 12,
      updatedAt: '2023-10-15T14:30:00Z'
    },
    {
      id: '2',
      name: 'Frontend App',
      environments: ['development', 'production'],
      variablesCount: 8,
      updatedAt: '2023-10-14T09:15:00Z'
    },
    {
      id: '3',
      name: 'Database Config',
      environments: ['development', 'staging', 'production', 'testing'],
      variablesCount: 15,
      updatedAt: '2023-10-12T11:45:00Z'
    },
    {
      id: '4',
      name: 'Authentication Service',
      environments: ['development', 'production'],
      variablesCount: 10,
      updatedAt: '2023-10-10T16:20:00Z'
    }
  ]
}
