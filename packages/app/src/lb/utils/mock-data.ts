// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { QueryFunctionContext } from 'core/react-query'
import { wait } from 'core/utils'
import { LBInfo, LBMetrics } from './types'

function generateMockData(hours: number) {
  const now = Date.now()
  const interval = (hours * 60 * 60 * 1000) / 100

  return Array.from({ length: 100 }, (_, i) => ({
    timestamp: now - (99 - i) * interval,
    value: Math.random() * 100 + Math.sin(i / 10) * 20 + 50
  }))
}

const mockLbInfo: LBInfo = {
  id: 134,
  name: 'production-alb',
  arn: 'arn:aws:elasticloadbalancing:us-east-1:123456789012:loadbalancer/app/production-alb/1234567890123456',
  dnsName: 'production-alb-1234567890.us-east-1.elb.amazonaws.com',
  state: 'active',
  scheme: 'internet-facing',
  type: 'application',
  createdTime: '2024-01-15T10:30:00Z',
  availabilityZones: ['us-east-1a', 'us-east-1b', 'us-east-1c']
}

export async function getLbMetrics({ queryKey }: QueryFunctionContext): Promise<LBMetrics> {
  await wait(100)
  const hours = parseInt(queryKey[1] as string)
  return {
    requestCountNum: 15420,
    responseTimeNum: 245,
    errorRateNum: 0.12,
    activeConnectionsNum: 1250,
    targetHealth: { healthy: 8, unhealthy: 0 },
    throughputNum: 2.4,
    requestCount: generateMockData(hours).map((d) => ({ ...d, value: d.value * 10 })),
    responseTime: generateMockData(hours).map((d) => ({ ...d, value: d.value * 2 })),
    errorRate: generateMockData(hours).map((d) => ({ ...d, value: Math.random() * 5 })),
    activeConnections: generateMockData(hours).map((d) => ({ ...d, value: Math.floor(d.value * 3) })),
    targetResponseTime: generateMockData(hours).map((d) => ({ ...d, value: d.value * 1.5 })),
    httpErrors: {
      http4xx: generateMockData(hours).map((d) => ({ ...d, value: Math.random() * 10 })),
      http5xx: generateMockData(hours).map((d) => ({ ...d, value: Math.random() * 3 }))
    }
  }
}

export async function getLbInfo(): Promise<LBInfo> {
  await wait(50)
  return mockLbInfo
}
