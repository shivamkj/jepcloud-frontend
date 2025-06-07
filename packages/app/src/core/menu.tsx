// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { settingsMenu } from 'app/settings'
import { RrModule } from 'icons/rr/fi-rr-module'
import { RrPulse } from 'icons/rr/fi-rr-pulse'
import { RrWindowAlt } from 'icons/rr/fi-rr-window-alt'
import { RrWorkflowSetting } from 'icons/rr/fi-rr-workflow-setting'
import { NestedMenu } from 'ui/utils/sidebar-menu'
import { routes } from './route-paths'

export const homeSidebarMenus: NestedMenu[] = [
  { name: 'Services', icon: <RrWindowAlt />, id: routes.servicesList },
  { name: 'Env Groups', icon: <RrPulse />, id: routes.envGroupList },
  { name: 'Global Events', icon: <RrWorkflowSetting />, id: routes.eventsList },
  { name: 'Settings', icon: <RrModule />, id: '#settings', innerMenus: settingsMenu },
]
