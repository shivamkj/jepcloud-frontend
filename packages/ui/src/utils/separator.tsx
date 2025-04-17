// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { clsxJoin } from 'ui/utils'

interface SeparatorProps {
  orientation?: 'horizontal' | 'vertical'
  className?: string
}

export function Separator({ className, orientation = 'horizontal', ...props }: SeparatorProps) {
  const customSize = className?.includes(orientation === 'horizontal' ? 'w-' : 'h-')

  return (
    <div
      className={clsxJoin(
        'shrink-0 bg-gray-200',
        orientation === 'horizontal' ? 'h-[2px]' : 'w-[2px]',
        !customSize && (orientation === 'horizontal' ? 'w-full' : 'h-full'),
        className
      )}
      {...props}
    />
  )
}
