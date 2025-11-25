// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { MetricCard } from 'app/lb/utils/metric-card'
import { Cpu, HardDrive, MemoryStick, Network } from 'fe/icons/lucide-react'
import { GaugeChart } from 'fe/ui/charts/gauge-chart'
import { SystemMetrics as SystemMetricsType } from './types'

interface SystemMetricsProps {
  data: SystemMetricsType
}

export function SystemMetrics({ data }: SystemMetricsProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">System Metrics</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="CPU Usage (%)" icon={Cpu}>
          <GaugeChart
            type="single"
            data={{ value: data.cpu, maxValue: 100, warningThreshold: 70, criticalThreshold: 85 }}
          />
        </MetricCard>

        <MetricCard title="Memory Usage (%)" icon={MemoryStick}>
          <GaugeChart
            type="single"
            data={{ value: data.memory, maxValue: 100, warningThreshold: 75, criticalThreshold: 90 }}
          />
        </MetricCard>

        <MetricCard title="Network Traffic (MB/s)" icon={Network}>
          <GaugeChart
            type="multi"
            maxValue={1000}
            data={[
              { label: 'In', value: data.network.in, color: '#3b82f6', maxValue: 1000 },
              { label: 'Out', value: data.network.out, color: '#10b981', maxValue: 1000 }
            ]}
          />
        </MetricCard>

        <MetricCard title="Disk Usage" icon={HardDrive}>
          <GaugeChart
            type="single"
            data={{ value: data.disk, maxValue: 100, unit: '%', warningThreshold: 80, criticalThreshold: 95 }}
          />
        </MetricCard>
      </div>
    </div>
  )
}
