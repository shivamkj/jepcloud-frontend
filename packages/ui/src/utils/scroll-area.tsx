// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

interface ScrollAreaProps {
  children: React.ReactNode
  outerClass?: string
  innerClass?: string
  ref: React.Ref<HTMLDivElement>
}

export function ScrollArea({ children, outerClass = '', innerClass = '', ref }: ScrollAreaProps) {
  return (
    <div className={`relative w-full overflow-hidden ${outerClass}`} ref={ref}>
      <div className={`size-full overflow-auto ${innerClass}`}>{children}</div>
    </div>
  )
}
