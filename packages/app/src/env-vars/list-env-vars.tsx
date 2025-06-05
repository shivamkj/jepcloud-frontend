// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/core/route-paths'
import { Link } from 'core/routing'

export default function EnvGroupList() {
  return (
    <div className="m-3 flex items-center justify-between">
      <h1>Env Groups</h1>
      <Link to={routes.envGroupView}>View Details</Link>
    </div>
  )
}
