// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { settingsMenu } from 'app/pages/settings'
import { RrModule } from 'icons/rr/fi-rr-module'
import { RrPulse } from 'icons/rr/fi-rr-pulse'
import { RrWindowAlt } from 'icons/rr/fi-rr-window-alt'
import { RrWorkflowSetting } from 'icons/rr/fi-rr-workflow-setting'
import { NestedMenu } from 'ui/utils/sidebar-menu'
import { routes } from './route-paths'

export const mainSidebarMenus: NestedMenu[] = [
  { name: 'Services', icon: <RrWindowAlt />, id: routes.servicesList },
  { name: 'Monitoring', icon: <RrPulse />, id: routes.monitoringHome },
  { name: 'Deployments', icon: <RrWorkflowSetting />, id: routes.ciHome },
  { name: 'Settings', icon: <RrModule />, id: '#settings', innerMenus: settingsMenu },
]
