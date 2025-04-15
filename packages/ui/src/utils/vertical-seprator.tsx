// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { clsxJoin } from 'ui/utils'

export function VerticalSeparator({ className }: { className?: string }) {
  return <hr className={clsxJoin('float-left w-[2px] bg-gray-200', className)}></hr>
}
