// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Activity, AlertTriangle, Clock, LucideIcon, Users, Zap } from 'fe/icons/lucide-react'
import { Card, CardContent, CardTitle } from 'fe/ui/basic/card'
import { LBMetrics } from './types'

interface MetricsGridProps {
  lb: LBMetrics
}
export function TopMetricsOverview({ lb }: MetricsGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
      <OverviewCard
        title="Request Count"
        value={formatNumber(lb.requestCountNum)}
        subtitle="Total requests"
        icon={Activity}
      />
      <OverviewCard title="Response Time" value={`${lb.responseTimeNum}ms`} subtitle="Average latency" icon={Clock} />
      <OverviewCard title="Error Rate" value={`${lb.errorRateNum}%`} subtitle="4xx + 5xx errors" icon={AlertTriangle} />
      <OverviewCard
        title="Active Connections"
        value={formatNumber(lb.activeConnectionsNum)}
        subtitle="Current connections"
        icon={Users}
      />
      <OverviewCard title="Throughput" value={`${lb.throughputNum} MB/s`} subtitle="Data transfer rate" icon={Zap} />
    </div>
  )
}

interface OverviewCardProps {
  title: string
  value: string | number
  subtitle: string
  icon: LucideIcon
  className?: string
}

function OverviewCard({ title, value, subtitle, icon: Icon, className }: OverviewCardProps) {
  return (
    <Card className={className}>
      <div className="flex flex-row items-center justify-between gap-y-1.5 space-y-0 p-6 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="size-4" />
      </div>
      <CardContent>
        <div className="text-2xl font-semibold">{value}</div>
        <p className="mt-1 text-xs">{subtitle}</p>
      </CardContent>
    </Card>
  )
}

function formatNumber(num: number) {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
  return num.toString()
}
