// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { QueryFunctionContext } from 'core/react-query'
import { wait } from 'core/utils'

// src/types/service.ts
export type ServiceCategory = 'backend' | 'cron'
export type ServiceStatus = 'running' | 'stopped' | 'deploying' | 'error'

export const serviceLanguage = {
  Javascript: 1,
  Python: 2,
  Ruby: 3,
  GoLang: 3
}

export const proxyType = {
  loadBalancer: 1,
  host: 2
}

export interface Service {
  id: string
  name: string
  description: string
  category: ServiceCategory
  status: ServiceStatus
  tags: string[]
  createdAt: string
  updatedAt: string
}

// Mock data
const mockServices: Service[] = [
  {
    id: '1',
    name: 'PostgreSQL Database',
    description: 'Production database for user data and analytics',
    category: 'backend',
    status: 'running',
    tags: ['production', 'postgres', 'v13'],
    createdAt: '2023-06-15T10:00:00Z',
    updatedAt: '2023-06-15T10:00:00Z'
  },
  {
    id: '2',
    name: 'User API',
    description: 'Backend service for user authentication and management',
    category: 'backend',
    status: 'running',
    tags: ['production', 'api', 'nodejs'],
    createdAt: '2023-06-10T08:30:00Z',
    updatedAt: '2023-06-14T15:45:00Z'
  },
  {
    id: '3',
    name: 'Marketing Website',
    description: 'Static site for company marketing and landing pages',
    category: 'cron',
    status: 'running',
    tags: ['production', 'marketing', 'react'],
    createdAt: '2023-05-20T09:15:00Z',
    updatedAt: '2023-06-12T11:30:00Z'
  },
  {
    id: '4',
    name: 'Data Processing Job',
    description: 'Background job for processing analytics data',
    category: 'backend',
    status: 'stopped',
    tags: ['development', 'analytics'],
    createdAt: '2023-06-05T14:20:00Z',
    updatedAt: '2023-06-13T16:10:00Z'
  },
  {
    id: '5',
    name: 'Redis Cache',
    description: 'In-memory cache for improving application performance',
    category: 'cron',
    status: 'running',
    tags: ['production', 'cache', 'redis'],
    createdAt: '2023-06-08T11:45:00Z',
    updatedAt: '2023-06-08T11:45:00Z'
  },
  {
    id: '6',
    name: 'Email Sender',
    description: 'Background service for sending transactional emails',
    category: 'backend',
    status: 'deploying',
    tags: ['production', 'email'],
    createdAt: '2023-06-14T13:25:00Z',
    updatedAt: '2023-06-14T13:25:00Z'
  }
]

export async function fetchServices(ctx: QueryFunctionContext): Promise<Service[]> {
  await wait(500)
  const activeCategory = ctx.queryKey[1] as string
  const searchQuery = ctx.queryKey[2] as string
  return mockServices.filter((service) => {
    const matchesSearch =
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory == 'all' || service.category == activeCategory
    return matchesSearch && matchesCategory
  })
}

interface CreateServiceData {
  name: string
  description: string
  category: ServiceCategory
  tags: string[]
}

export async function createService(data: CreateServiceData): Promise<Service> {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const newService: Service = {
        id: `${Date.now()}`,
        name: data.name,
        description: data.description,
        category: data.category,
        status: 'deploying',
        tags: data.tags,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }

      mockServices.push(newService)
      resolve(newService)
    }, 1000)
  })
}
