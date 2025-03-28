// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/utils/route-paths'

export function projectSetupRoute(status: number): string {
  switch (status) {
    case 1:
      return routes.setupCluster
    default:
      throw new Error('invalid step while rendering onboarding')
  }
}
