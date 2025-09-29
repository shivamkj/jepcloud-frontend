// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

export interface LBMetrics {
  requestCountNum: number
  responseTimeNum: number
  errorRateNum: number
  activeConnectionsNum: number
  targetHealth: {
    healthy: number
    unhealthy: number
  }
  throughputNum: number
  requestCount: { timestamp: number; value: number }[]
  responseTime: { timestamp: number; value: number }[]
  errorRate: { timestamp: number; value: number }[]
  activeConnections: { timestamp: number; value: number }[]
  targetResponseTime: { timestamp: number; value: number }[]
  httpErrors: {
    http4xx: { timestamp: number; value: number }[]
    http5xx: { timestamp: number; value: number }[]
  }
}

export interface LBInfo {
  id: number
  name: string
  arn: string
  dnsName: string
  state: 'active' | 'provisioning' | 'failed'
  scheme: 'internet-facing' | 'internal'
  type: 'application' | 'network'
  createdTime: string
  availabilityZones: string[]
}

export interface TimeRange {
  label: string
  value: string
  hours: number
}

export interface LbList {
  id: number
  name: string
}
