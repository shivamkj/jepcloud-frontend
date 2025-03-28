// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { forwardRef } from 'react'

interface ScrollAreaProps {
  children: React.ReactNode
  outerClass?: string
  innerClass?: string
}

export const ScrollArea = forwardRef(__ScrollArea)

function __ScrollArea(
  { children, outerClass = '', innerClass = '' }: ScrollAreaProps,
  ref: React.ForwardedRef<HTMLDivElement>
) {
  return (
    <div className={`relative w-full overflow-hidden ${outerClass}`} ref={ref}>
      <div className={`size-full overflow-auto ${innerClass}`}>{children}</div>
    </div>
  )
}
