// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { MetricCard } from 'app/lb/utils/metric-card'
import { Activity, AlertTriangle, BarChart3, TrendingUp } from 'fe/icons/lucide-react'
import { GaugeChart } from 'fe/ui/charts/gauge-chart'
import { LbMetrics as ProxyMetricsType } from './types'

interface LbMetricsProps {
  data: ProxyMetricsType
}

export function LbMetrics({ data }: LbMetricsProps) {
  const errorRate = (data.errorCount / data.requestCount) * 100
  const successRate = 100 - errorRate

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">Proxy Metrics</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="Request Count" icon={BarChart3}>
          <GaugeChart
            type="single"
            data={{ value: data.requestCount, maxValue: 20000, warningThreshold: 15000, criticalThreshold: 18000 }}
          />
        </MetricCard>

        <MetricCard title="Success vs Error Rate (%)" icon={TrendingUp}>
          <GaugeChart
            type="multi"
            maxValue={100}
            data={[
              { label: 'Success', value: successRate, color: '#10b981', maxValue: 100 },
              { label: 'Error', value: errorRate, color: '#ef4444', maxValue: 100 }
            ]}
          />
        </MetricCard>

        <MetricCard title="Error Rate (%)" icon={AlertTriangle}>
          <GaugeChart
            type="single"
            data={{ value: errorRate, maxValue: 100, warningThreshold: 2, criticalThreshold: 5 }}
          />
        </MetricCard>

        <MetricCard title="Response Time (ms)" icon={Activity}>
          <GaugeChart
            type="single"
            data={{ value: data.responseTime, maxValue: 1000, warningThreshold: 300, criticalThreshold: 500 }}
          />
        </MetricCard>
      </div>
    </div>
  )
}
