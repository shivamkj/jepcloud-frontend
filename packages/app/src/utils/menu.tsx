// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { RrCodeBranch } from 'icons/rr/fi-rr-code-branch'
import { RrIt } from 'icons/rr/fi-rr-it'
import { RrModule } from 'icons/rr/fi-rr-module'
import { RrPulse } from 'icons/rr/fi-rr-pulse'
import { RrRestock } from 'icons/rr/fi-rr-restock'
import { RrSystemCloud } from 'icons/rr/fi-rr-system-cloud'
import { RrWindowAlt } from 'icons/rr/fi-rr-window-alt'
import { RrWorkflowSetting } from 'icons/rr/fi-rr-workflow-setting'
import { NestedMenu } from 'ui/utils/sidebar-menu'
import { routes } from './route-paths'

export const mainSidebarMenus: NestedMenu[] = [
  { name: 'Applications', icon: <RrWindowAlt />, id: routes.appsList },
  { name: 'Services', icon: <RrIt />, id: routes.listServers },

  { name: 'Monitoring', icon: <RrPulse />, id: routes.monitoringHome },
  { name: 'CI', icon: <RrWorkflowSetting />, id: routes.ciHome },
  {
    id: '#configurations',
    name: 'Configurations',
    icon: <RrModule />,
    innerMenus: [
      { name: 'Repositories', icon: <RrCodeBranch />, id: routes.listRepo },
      { name: 'Providers', icon: <RrSystemCloud />, id: routes.providersList },
      { name: 'Environments', icon: <RrRestock />, id: routes.environmentList },
    ],
  },
]
