// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { MetricCard } from 'app/lb/utils/metric-card'
import { servicesMetrics, servicesMetricsHistory } from 'app/shared/query-keys'
import { RenderQueryPage, useQuery } from 'fe/core/react-query'
import { Clock, Cpu, MemoryStick, Network, RefreshCw } from 'fe/icons/lucide-react'
import { Button } from 'fe/ui/basic/button'
import { LineChart } from 'fe/ui/charts/line-chart'
import { onChangeCallback, SelectRaw } from 'fe/ui/inputs/select'
import { useState } from 'react'
import { LbMetrics } from './metrics/lb-metrics'
import { historyMock, mockMetrics } from './metrics/mock-data'
import { SystemMetrics } from './metrics/system-metrics'

export default function Metrics() {
  const [timeRange, setTimeRange] = useState('24h')
  const query = useQuery({ queryKey: servicesMetrics(), queryFn: mockMetrics, refetchInterval: 5000 })

  const { data: historicalData } = useQuery({
    queryKey: servicesMetricsHistory(timeRange),
    queryFn: historyMock,
    refetchInterval: 30000
  })

  return (
    <RenderQueryPage
      result={query}
      render={(currentMetrics) => {
        return (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-semibold text-gray-900">Application Metrics</h1>
                <p className="mt-1 text-gray-600">Monitor your application's performance and health</p>
              </div>
              <div className="flex items-center space-x-4">
                <SelectRaw options={timeRanges} onChange={setTimeRange as onChangeCallback} value={timeRange} />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => query.refetch()}
                  className="flex items-center space-x-2">
                  <RefreshCw className="size-4" />
                  <span>Refresh</span>
                </Button>
              </div>
            </div>

            <SystemMetrics data={currentMetrics.system} />
            <LbMetrics data={currentMetrics.proxy} />

            {historicalData && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-gray-800">Historical Trends</h2>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <MetricCard title="CPU Usage (%)" icon={Cpu}>
                    <LineChart
                      data={historicalData.map((d) => ({ timestamp: d.timestamp, value: d.system.cpu }))}
                      color="#3b82f6"
                    />
                  </MetricCard>
                  <MetricCard title="Memory Usage (%)" icon={MemoryStick}>
                    <LineChart
                      data={historicalData.map((d) => ({ timestamp: d.timestamp, value: d.system.memory }))}
                      color="#8b5cf6"
                    />
                  </MetricCard>

                  <MetricCard title="Response Time (ms)" icon={Clock}>
                    <LineChart
                      data={historicalData.map((d) => ({ timestamp: d.timestamp, value: d.proxy.responseTime }))}
                      color="#10b981"
                    />
                  </MetricCard>

                  <MetricCard title="Request Count" icon={Network}>
                    <LineChart
                      data={historicalData.map((d) => ({ timestamp: d.timestamp, value: d.proxy.requestCount }))}
                      color="#f59e0b"
                    />
                  </MetricCard>
                </div>
              </div>
            )}
          </div>
        )
      }}
    />
  )
}

const timeRanges = [
  { value: '1h', label: 'Last Hour' },
  { value: '6h', label: 'Last 6 Hours' },
  { value: '24h', label: 'Last 24 Hours' },
  { value: '7d', label: 'Last 7 Days' }
]
