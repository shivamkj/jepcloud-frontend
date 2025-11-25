// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Activity, AlertTriangle, Clock, Target, Users, XCircle } from 'fe/icons/lucide-react'
import { LineChart } from 'fe/ui/charts/line-chart'
import { MetricCard, MultiLineChartCard } from './metric-card'
import { LBMetrics } from './types'

interface MetricsGridProps {
  metrics: LBMetrics
}

export function MetricsGrid({ metrics }: MetricsGridProps) {
  return (
    <div className="space-y-6">
      {/* Main Metrics Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <MetricCard title="Request Count" icon={Activity}>
          <LineChart data={metrics.requestCount} color="#3b82f6" yAxisLabel="Requests" fill />
        </MetricCard>

        <MetricCard title="Response Time" icon={Clock}>
          <LineChart data={metrics.responseTime} color="#10b981" yAxisLabel="ms" fill />
        </MetricCard>

        <MetricCard title="Error Rate" icon={AlertTriangle}>
          <LineChart data={metrics.errorRate} color="#ef4444" yAxisLabel="%" fill />
        </MetricCard>

        <MetricCard title="Active Connections" icon={Users}>
          <LineChart data={metrics.activeConnections} color="#8b5cf6" yAxisLabel="Connections" fill />
        </MetricCard>

        <MetricCard title="Target Response Time" icon={Target}>
          <LineChart data={metrics.targetResponseTime} color="#f59e0b" yAxisLabel="ms" fill />
        </MetricCard>

        <MetricCard title="HTTP Errors" icon={XCircle}>
          <LineChart
            data={metrics.httpErrors.http4xx.map((item, index) => ({
              timestamp: item.timestamp,
              value: item.value + (metrics.httpErrors.http5xx[index]?.value || 0)
            }))}
            color="#dc2626"
            yAxisLabel="Errors"
            fill
          />
        </MetricCard>
      </div>

      {/* Detailed Charts Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <MultiLineChartCard
          title="Response Time Comparison"
          series={[
            {
              label: 'LB Response Time',
              data: metrics.responseTime,
              color: '#10b981',
              fill: false
            },
            {
              label: 'Target Response Time',
              data: metrics.targetResponseTime,
              color: '#f59e0b',
              fill: false
            }
          ]}
          height={250}
        />

        <MultiLineChartCard
          title="HTTP Error Breakdown"
          series={[
            {
              label: '4xx Errors',
              data: metrics.httpErrors.http4xx,
              color: '#f59e0b',
              fill: false
            },
            {
              label: '5xx Errors',
              data: metrics.httpErrors.http5xx,
              color: '#ef4444',
              fill: false
            }
          ]}
          height={250}
        />
      </div>

      {/* Full Width Chart */}
      <div className="w-full">
        <MultiLineChartCard
          title="Traffic Overview"
          series={[
            {
              label: 'Request Count',
              data: metrics.requestCount.map((d) => ({ ...d, value: d.value / 10 })), // Scale down for better visualization
              color: '#3b82f6',
              fill: true
            },
            {
              label: 'Active Connections',
              data: metrics.activeConnections,
              color: '#8b5cf6',
              fill: false
            }
          ]}
          height={300}
        />
      </div>
    </div>
  )
}
