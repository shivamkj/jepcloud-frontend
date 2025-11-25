// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ApplicationLayout } from 'app/shared/application-layout'
import { routes } from 'app/shared/route-paths'
import { RrCodeBranch } from 'fe/icons/rr/fi-rr-code-branch'
import { RrFileInvoice } from 'fe/icons/rr/fi-rr-file-invoice'
import { RrList } from 'fe/icons/rr/fi-rr-list'
import { RrRestock } from 'fe/icons/rr/fi-rr-restock'
import { RrTeamCheck } from 'fe/icons/rr/fi-rr-team-check'
import { RrWorld } from 'fe/icons/rr/fi-rr-world'
import { cloneElement } from 'react'

export const settingsMenu = [
  { name: 'Billing', icon: <RrFileInvoice />, id: routes.billing },
  { name: 'Users', icon: <RrTeamCheck />, id: routes.usersList },
  { name: 'Team', icon: <RrTeamCheck />, id: routes.teamsList },
  { name: 'Domains', icon: <RrWorld />, id: routes.domains },
  { name: 'Environments', icon: <RrRestock />, id: routes.environmentList },
  { name: 'Container Registry', icon: <RrList />, id: routes.registryList },
  { name: 'Git Accounts', icon: <RrCodeBranch />, id: routes.gitAccounts }
]

export const settingsWrapper = <ApplicationLayout menuList={settingsMenu} backLink={routes.servicesList} />

export const settingsWrapperMd = cloneElement(settingsWrapper, { maxWidth: '640px' })
