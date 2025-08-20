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
}

// Mock data
const mockServices: Service[] = [
  {
    id: '1',
    name: 'PostgreSQL Database',
    description: 'Production database for user data and analytics',
    category: 'backend',
    status: 'running'
  },
  {
    id: '2',
    name: 'User API',
    description: 'Backend service for user authentication and management',
    category: 'backend',
    status: 'running'
  },
  {
    id: '3',
    name: 'Marketing Website',
    description: 'Static site for company marketing and landing pages',
    category: 'cron',
    status: 'running'
  },
  {
    id: '4',
    name: 'Data Processing Job',
    description: 'Background job for processing analytics data',
    category: 'backend',
    status: 'stopped'
  },
  {
    id: '5',
    name: 'Redis Cache',
    description: 'In-memory cache for improving application performance',
    category: 'cron',
    status: 'running'
  },
  {
    id: '6',
    name: 'Email Sender',
    description: 'Background service for sending transactional emails',
    category: 'backend',
    status: 'deploying'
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
        status: 'deploying'
      }

      mockServices.push(newService)
      resolve(newService)
    }, 1000)
  })
}
