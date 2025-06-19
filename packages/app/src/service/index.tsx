// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ApplicationLayout } from 'app/shared/application-layout'
import { routes } from 'app/shared/route-paths'
import { Navigate, useParams } from 'core/routing'
import { RrRestock } from 'icons/rr/fi-rr-restock'
import { RrTeamCheck } from 'icons/rr/fi-rr-team-check'
import { RrWorld } from 'icons/rr/fi-rr-world'
import { ReactNode } from 'react'

function ServiceWrapper({ children }: { children?: ReactNode }) {
  const { id } = useParams<{ id: string | undefined }>()
  if (id == null) return <Navigate to={routes.servicesList} />

  const serviceMenu = [
    { name: 'Details', icon: <RrTeamCheck />, id: routes.toServiceDetails(id) },
    { name: 'Realtime Logs', icon: <RrWorld />, id: routes.toServiceLogs(id) },
    { name: 'Metrics', icon: <RrTeamCheck />, id: routes.toServiceMetrics(id) },
    { name: 'Env Vars', icon: <RrRestock />, id: routes.toServiceEnvVars(id) },
    { name: 'Settings', icon: <RrTeamCheck />, id: routes.toServiceSettings(id) },
  ]

  return (
    <ApplicationLayout menuList={serviceMenu} backLink={routes.servicesList}>
      {children}
    </ApplicationLayout>
  )
}

export const serviceWrapper = <ServiceWrapper />
