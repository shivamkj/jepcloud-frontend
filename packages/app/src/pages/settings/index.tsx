// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ApplicationLayout } from 'app/components/application-layout'
import { routes } from 'app/utils/route-paths'
import { RrCodeBranch } from 'icons/rr/fi-rr-code-branch'
import { RrFileInvoice } from 'icons/rr/fi-rr-file-invoice'
import { RrRestock } from 'icons/rr/fi-rr-restock'
import { RrSystemCloud } from 'icons/rr/fi-rr-system-cloud'
import { RrTeamCheck } from 'icons/rr/fi-rr-team-check'
import { RrWorld } from 'icons/rr/fi-rr-world'

export const settingsMenu = [
  { name: 'Repositories', icon: <RrCodeBranch />, id: routes.listRepo },
  { name: 'Providers', icon: <RrSystemCloud />, id: routes.providersList },
  { name: 'Environments', icon: <RrRestock />, id: routes.environmentList },
  { name: 'Billing', icon: <RrFileInvoice />, id: routes.billing },
  { name: 'Team', icon: <RrTeamCheck />, id: routes.team },
  { name: 'Domains', icon: <RrWorld />, id: routes.domains },
]

export const settingsWrapper = <ApplicationLayout menuList={settingsMenu} backLink={routes.servicesList} />
