// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ApplicationLayout } from 'app/shared/application-layout'
import { serviceDetails } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { RenderQueryPage, useQuery } from 'fe/core/react-query'
import { useParams } from 'fe/core/routing'
import { Navigate } from 'fe/core/routing/components'
import { RrRestock } from 'fe/icons/rr/fi-rr-restock'
import { RrTeamCheck } from 'fe/icons/rr/fi-rr-team-check'
import { RrWorld } from 'fe/icons/rr/fi-rr-world'
import { ReactNode } from 'react'
import { getServiceDetails } from './utils/query'

export function ServiceWrapper({ children }: { children?: ReactNode }) {
  const { id } = useParams<{ id: string | undefined }>()
  if (id == null) return <Navigate to={routes.servicesList} />

  const serviceMenu = [
    { name: 'Details', icon: <RrTeamCheck />, id: routes.toServiceDetails(id) },
    { name: 'Realtime Logs', icon: <RrWorld />, id: routes.toServiceLogs(id) },
    { name: 'Metrics', icon: <RrTeamCheck />, id: routes.toServiceMetrics(id) },
    { name: 'Env Vars', icon: <RrRestock />, id: routes.toServiceEnvVars(id) },
    { name: 'Settings', icon: <RrTeamCheck />, id: routes.toServiceSettings(id) }
  ]

  const query = useQuery({ queryKey: serviceDetails(id), queryFn: getServiceDetails })

  return (
    <RenderQueryPage
      result={query}
      render={(_) => (
        <ApplicationLayout menuList={serviceMenu} backLink={routes.servicesList}>
          {children}
        </ApplicationLayout>
      )}
    />
  )
}
