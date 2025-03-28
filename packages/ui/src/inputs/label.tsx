// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { clsx } from 'ui/utils'

interface Label {
  className?: string
  htmlFor?: string
  children: React.ReactNode
}

export function Label({ className, ...props }: Label) {
  return (
    <label
      className={clsx(
        'text-sm font-light leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
        className
      )}
      {...props}
    />
  )
}
