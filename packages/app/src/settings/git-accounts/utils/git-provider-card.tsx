// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/shared/route-paths'
import { Plus } from 'fe/icons/lucide-react'
import { buttonVariants } from 'fe/ui/basic/button-style'
import { Card } from 'fe/ui/basic/card'

interface GitProviderCardProps {
  id: number
  name: string
  icon: React.ReactElement
}

export function GitProviderCard(props: GitProviderCardProps) {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between gap-2 p-3">
        <div className="flex items-center space-x-4">
          <div className="flex size-12 items-center justify-center">{props.icon}</div>
          <h3 className="font-semibold">{props.name}</h3>
        </div>

        <a
          href={routes.toGitOauthRedirect(props.id)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ size: 'sm', variant: 'outline', className: 'flex items-center space-x-2' })}>
          <Plus className="size-4" />
          <span>Connect</span>
        </a>
      </div>
    </Card>
  )
}
