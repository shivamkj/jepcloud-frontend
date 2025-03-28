// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Git } from 'icons/custom/git'
import { RrCalendarClock } from 'icons/rr/fi-rr-calendar-clock'
import { RrLink } from 'icons/rr/fi-rr-link'
import { RrLockOpenAlt } from 'icons/rr/fi-rr-lock-open-alt'

export function RepoCard() {
  return (
    <div className="foreground shadow-card flex flex-col gap-1 rounded-md p-3">
      <div className="flex items-center justify-start gap-1.5">
        <div className="flex grow items-center gap-2">
          <Git className="size-6" />
          <span className="text-base">react-hook-form</span>
        </div>
        <RrLockOpenAlt className="size-3.5 text-gray-600" />
      </div>
      <div className="flex min-w-0 items-center gap-3">
        <a className="truncate" href="https://github.com/react-hook-form/react-hook-form" target="_blank">
          <RrLink className="float-left mr-1 mt-2 size-3" />
          <span className="text-xs underline decoration-gray-400">github.com/react-hook-form/react-hook-form</span>
        </a>
        <div className="flex items-center gap-1">
          <RrCalendarClock className="size-3" />
          <div className="whitespace-nowrap text-sm font-light">23 h</div>
        </div>
      </div>
    </div>
  )
}
