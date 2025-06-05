// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { wait } from 'core/utils'

export type EventStatus = 'success' | 'failed' | 'in_progress' | 'warning'
export type EventCategory = 'deployment' | 'config' | 'system' | 'security'

export interface EventType {
  id: string
  title: string
  description: string
  timestamp: string
  status: EventStatus
  category: EventCategory
  service?: string
  environment?: string
  user?: string
  details?: Record<string, any>
}

export async function fetchEvents() {
  await wait(500)
  return mockEvents
}

export const mockEvents: EventType[] = [
  {
    id: '1',
    title: 'API Service Deployment',
    description: 'Successfully deployed v2.3.0 to production',
    timestamp: '2023-08-15T14:30:00Z',
    status: 'success',
    category: 'deployment',
    service: 'API Service',
    environment: 'production',
    user: 'deploy-bot',
  },
  {
    id: '2',
    title: 'Database Migration Failed',
    description: 'Failed to apply schema changes to users table',
    timestamp: '2023-08-15T13:45:00Z',
    status: 'failed',
    category: 'deployment',
    service: 'Database',
    environment: 'staging',
    user: 'jane.doe',
  },
  {
    id: '3',
    title: 'Config Update',
    description: 'Updated rate limiting settings for authentication service',
    timestamp: '2023-08-15T12:15:00Z',
    status: 'success',
    category: 'config',
    service: 'Authentication',
    environment: 'production',
    user: 'john.smith',
  },
  {
    id: '4',
    title: 'Frontend Deployment',
    description: 'Deploying v1.5.2 to production',
    timestamp: '2023-08-15T11:30:00Z',
    status: 'in_progress',
    category: 'deployment',
    service: 'Frontend',
    environment: 'production',
    user: 'deploy-bot',
  },
  {
    id: '5',
    title: 'Security Alert',
    description: 'Unusual login activity detected from unknown IP address',
    timestamp: '2023-08-15T10:45:00Z',
    status: 'warning',
    category: 'security',
    service: 'Authentication',
    environment: 'production',
  },
  {
    id: '6',
    title: 'System Maintenance',
    description: 'Scheduled database backup completed',
    timestamp: '2023-08-15T09:00:00Z',
    status: 'success',
    category: 'system',
    service: 'Database',
    environment: 'all',
  },
  {
    id: '7',
    title: 'API Rate Limit Exceeded',
    description: 'Customer account exceeded API rate limits',
    timestamp: '2023-08-15T08:30:00Z',
    status: 'warning',
    category: 'system',
    service: 'API Gateway',
    environment: 'production',
  },
]
