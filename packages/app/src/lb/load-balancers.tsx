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
