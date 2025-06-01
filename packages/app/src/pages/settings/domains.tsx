// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/utils/route-paths'
import { Link } from 'core/routing'

export default function Domains() {
  return (
    <div className="m-3 flex items-center justify-between">
      <h1>Domains</h1>
      <Link to={routes.toDomainDetails('shivamjha')}>Details Page</Link>
    </div>
  )
}
