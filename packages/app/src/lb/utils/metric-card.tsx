// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { LucideIcon } from 'fe/icons/lucide-react'
import { Card, CardContent, CardTitle } from 'fe/ui/basic/card'
import { MultiLineChart, MultiLineChartProps } from 'fe/ui/charts/multi-line-chart'

interface MetricCardProps {
  title: string
  icon: LucideIcon
  children: React.ReactNode
}

export function MetricCard({ title, icon: Icon, children }: MetricCardProps) {
  return (
    <Card className="h-full">
      <div className="flex flex-row items-center justify-between gap-y-1.5 space-y-0 p-6 pb-2">
        <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
        <Icon className="size-4 text-gray-400" />
      </div>
      <CardContent className="mt-2">{children}</CardContent>
    </Card>
  )
}

interface MultiLineChartCardProps extends MultiLineChartProps {
  title: string
}

export function MultiLineChartCard({ title, ...props }: MultiLineChartCardProps) {
  return (
    <div className="w-full rounded-lg border bg-gray-50 p-4">
      <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>
      <MultiLineChart {...props} />
    </div>
  )
}
