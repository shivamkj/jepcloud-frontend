// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ApplicationLayout } from 'app/core/application-layout'
import { routes } from 'app/core/route-paths'
import { RrFileInvoice } from 'icons/rr/fi-rr-file-invoice'
import { RrRestock } from 'icons/rr/fi-rr-restock'
import { RrTeamCheck } from 'icons/rr/fi-rr-team-check'
import { RrWorld } from 'icons/rr/fi-rr-world'

export const serviceMenu = [
  { name: 'Events', icon: <RrTeamCheck />, id: routes.serviceDetails },
  { name: 'Logs', icon: <RrWorld />, id: routes.domains },
  { name: 'Metrics', icon: <RrTeamCheck />, id: routes.teamsList },
  { name: 'Env Vars', icon: <RrRestock />, id: routes.teamsList },
  { name: 'Scaling', icon: <RrFileInvoice />, id: routes.billing },
  { name: 'Settings', icon: <RrTeamCheck />, id: routes.teamsList },
]

export const serviceWrapper = <ApplicationLayout menuList={serviceMenu} backLink={routes.servicesList} />
