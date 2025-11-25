// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { wait } from 'fe/core/utils'
import { MetricsData } from './types'

export async function mockMetrics(): Promise<MetricsData> {
  await wait(5)
  return {
    system: {
      cpu: Math.floor(Math.random() * 100),
      memory: Math.floor(Math.random() * 100),
      network: {
        in: Math.floor(Math.random() * 1000),
        out: Math.floor(Math.random() * 800)
      },
      disk: Math.floor(Math.random() * 100),
      timestamp: new Date().toISOString()
    },
    proxy: {
      requestCount: Math.floor(Math.random() * 10000),
      errorCount: Math.floor(Math.random() * 100),
      responseTime: Math.floor(Math.random() * 500) + 50,
      timestamp: new Date().toISOString()
    }
  }
}

export async function historyMock() {
  await wait(100)
  const data = []
  for (let i = 0; i < 24; i++) {
    const mock = await mockMetrics()
    data.push({ timestamp: Date.now() - (23 - i) * 60 * 60 * 1000, ...mock })
  }
  return data
}
