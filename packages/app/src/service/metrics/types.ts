// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

export interface SystemMetrics {
  cpu: number
  memory: number
  network: {
    in: number
    out: number
  }
  disk: number
  timestamp: string
}

export interface LbMetrics {
  requestCount: number
  errorCount: number
  responseTime: number
  timestamp: string
}

export interface MetricsData {
  system: SystemMetrics
  proxy: LbMetrics
}
