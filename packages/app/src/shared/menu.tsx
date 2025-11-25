// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { settingsMenu } from 'app/settings'
import { RrDatabase } from 'fe/icons/rr/fi-rr-database'
import { RrModule } from 'fe/icons/rr/fi-rr-module'
import { RrPulse } from 'fe/icons/rr/fi-rr-pulse'
import { RrWindowAlt } from 'fe/icons/rr/fi-rr-window-alt'
import { RrWorkflowSetting } from 'fe/icons/rr/fi-rr-workflow-setting'
import { NestedMenu } from 'fe/ui/utils/sidebar-menu'
import { routes } from './route-paths'

export const homeSidebarMenus: NestedMenu[] = [
  { name: 'Services', icon: <RrWindowAlt />, id: routes.servicesList },
  { name: 'Env Groups', icon: <RrPulse />, id: routes.envGroupList },
  { name: 'Global Events', icon: <RrWorkflowSetting />, id: routes.eventsList },
  { name: 'Load Balancer', icon: <RrDatabase />, id: routes.loadBalancers },
  { name: 'Settings', icon: <RrModule />, id: '#settings', innerMenus: settingsMenu }
]
