// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/utils/route-paths'
import { navigate } from 'core/routing'
import { Button } from 'ui/core/button'
import { AppCard } from './components/app-card'

export default function AppsList() {
  return (
    <>
      <div className="foreground shadow-card mb-8 flex items-center justify-between rounded-lg p-4">
        <h1 className="text-lg">Applications</h1>
        <Button onClick={() => navigate(routes.createServers)}>Create</Button>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <AppCard />
        <AppCard />
        <AppCard />
        <AppCard />
        <AppCard />
        <AppCard />
      </div>
    </>
  )
}
