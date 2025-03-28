// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/utils/route-paths'
import { navigate } from 'core/routing'
import { Button } from 'ui/core/button'

export default function ServersList() {
  return (
    <div className="m-3 flex items-center justify-between">
      <h1>List</h1>
      <Button onClick={() => navigate(routes.createServers)}>Create</Button>
    </div>
  )
}
