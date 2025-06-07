// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/core/route-paths'
import { Link } from 'core/routing'

export default function Team() {
  return (
    <div className="m-3 flex items-center justify-between">
      <h1>Team</h1>
      <Link to={routes.newTeam}>New Team</Link>
    </div>
  )
}
