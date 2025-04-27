// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ApplicationLayout } from 'app/components/application-layout'
import { routes } from 'app/utils/route-paths'
import { RrCodeBranch } from 'icons/rr/fi-rr-code-branch'
import { RrRestock } from 'icons/rr/fi-rr-restock'
import { RrSystemCloud } from 'icons/rr/fi-rr-system-cloud'

export const settingsMenu = [
  { name: 'Repositories', icon: <RrCodeBranch />, id: routes.listRepo },
  { name: 'Providers', icon: <RrSystemCloud />, id: routes.providersList },
  { name: 'Environments', icon: <RrRestock />, id: routes.environmentList },
]

export const settingsWrapper = <ApplicationLayout menuList={settingsMenu} backLink={routes.servicesList} />
