// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { clsxJoin } from 'ui/utils'

export function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={clsxJoin('animate-pulse rounded-md bg-gray-900/20', className)} {...props} />
}
