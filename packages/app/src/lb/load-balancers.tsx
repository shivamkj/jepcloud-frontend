// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/shared/route-paths'
import { navigate } from 'core/routing'
import { Button } from 'ui/basic/button'

export default function LoadBalancers() {
  return (
    <div>
      <Button onClick={(_) => navigate(routes.newLoadBalancer)}>New Load Balancer</Button>
    </div>
  )
}
