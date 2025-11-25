// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { lbMetrics, lbOne } from 'app/shared/query-keys'
import { RenderQueryPage, useQuery } from 'fe/core/react-query'
import { RefreshCw } from 'fe/icons/lucide-react'
import { Button } from 'fe/ui/basic/button'
import { useState } from 'react'
import { LbHeader } from './lb-header'
import { MetricsGrid } from './metrics-grid'
import { getLbInfo, getLbMetrics } from './mock-data'
import { TopMetricsOverview } from './top-overview'
import { TimeRange } from './types'

const timeRanges: TimeRange[] = [
  { label: '1H', value: '1', hours: 1 },
  { label: '6H', value: '6', hours: 6 },
  { label: '24H', value: '24', hours: 24 },
  { label: '7D', value: '168', hours: 168 },
  { label: '30D', value: '720', hours: 720 }
]

export function LoadBalancerInfo({ id }: { id: number }) {
  const [selectedTimeRange, setSelectedTimeRange] = useState('24')

  const queryResult = useQuery({ queryKey: lbOne(id), queryFn: getLbInfo })
  const metricsResult = useQuery({
    queryKey: lbMetrics(id, selectedTimeRange),
    queryFn: getLbMetrics,
    staleTime: 30000,
    refetchInterval: 30000
  })

  return (
    <RenderQueryPage
      result={queryResult}
      render={(lbInfo) => {
        return (
          <>
            <LbHeader id={id} data={lbInfo} />

            <div className="flex flex-row items-center justify-between gap-4">
              <h2 className="text-lg font-semibold text-gray-900">Metrics Overview</h2>

              <div className="flex items-center gap-4">
                <div className="flex space-x-2">
                  {timeRanges.map((range) => (
                    <Button
                      key={range.value}
                      variant={selectedTimeRange === range.value ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedTimeRange(range.value)}
                      className="text-xs">
                      {range.label}
                    </Button>
                  ))}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => metricsResult.refetch()}
                  className="flex items-center gap-2">
                  <RefreshCw className="size-4" />
                  Refresh
                </Button>
              </div>
            </div>

            <RenderQueryPage
              result={metricsResult}
              render={(metrics) => {
                return (
                  <>
                    <TopMetricsOverview lb={metrics} />
                    <MetricsGrid metrics={metrics} />
                  </>
                )
              }}
            />
          </>
        )
      }}
    />
  )
}
