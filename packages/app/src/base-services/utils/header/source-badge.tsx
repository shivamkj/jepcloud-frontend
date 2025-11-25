// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Git } from 'fe/icons/custom/git'
import { Container } from 'fe/icons/lucide-react'
import { clsx } from 'fe/ui/utils'

interface SourceBadgeProps {
  source: 'github' | 'container_registry'
  repository?: string
  containerImage?: string
  branch?: string
}

export function SourceBadge({ source, repository, containerImage, branch }: SourceBadgeProps) {
  const isGithub = source === 'github'

  return (
    <div className="flex items-center gap-2 text-sm">
      <div
        className={clsx(
          'flex items-center gap-1.5 rounded-md px-2.5 py-1',
          isGithub ? 'bg-gray-100 text-gray-700' : 'bg-primary-50 text-primary-700'
        )}>
        {isGithub ? <Git className="text-primary-600 size-4" /> : <Container className="size-4" />}
        <span className="font-medium">{isGithub ? 'GitHub' : 'Container Registry'}</span>
      </div>
      <span className="text-gray-600">{isGithub ? repository : containerImage}</span>
      {branch && <span className="rounded bg-gray-100 px-2 py-0.5 font-mono text-xs text-gray-700">{branch}</span>}
    </div>
  )
}
