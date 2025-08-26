// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Plus } from 'icons/lucide-react'
import { Button } from 'ui/basic/button'
import { Card } from 'ui/basic/card'

interface GitProviderCardProps {
  name: string
  icon: React.ReactElement
  onConnect: () => void
}

export function GitProviderCard(props: GitProviderCardProps) {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between gap-2 p-3">
        <div className="flex items-center space-x-4">
          <div className="flex size-12 items-center justify-center">{props.icon}</div>
          <h3 className="font-semibold">{props.name}</h3>
        </div>

        <Button size="sm" variant="outline" onClick={() => props.onConnect()} className="flex items-center space-x-2">
          <Plus className="size-4" />
          <span>Connect</span>
        </Button>
      </div>
    </Card>
  )
}
