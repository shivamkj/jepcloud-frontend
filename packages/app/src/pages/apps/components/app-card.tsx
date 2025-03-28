// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { GoogleCloud } from 'icons/custom/brands/google-cloud'
import { RrCalendarClock } from 'icons/rr/fi-rr-calendar-clock'
import { RrExclamation } from 'icons/rr/fi-rr-exclamation'
import { RrTags } from 'icons/rr/fi-rr-tags'
import { Separator } from 'ui/utils/separator'

export function AppCard() {
  return (
    <div className="foreground shadow-card flex flex-col gap-2.5 rounded-md p-3">
      <div className="flex items-center justify-start gap-1.5">
        <div className="flex grow items-center gap-2">
          <span className="text-base">Infra-React-FE</span>
          <Separator orientation="vertical" className="h-4" />
          <span className="text-sm font-light">Staging</span>
        </div>
        <RrExclamation className="size-3.5 text-red-600" />
      </div>
      <div className="flex gap-2">
        <div className="grow">
          <GoogleCloud className="size-4" />
        </div>
        <div className="flex items-center gap-1">
          <RrTags className="size-3" />
          <div className="text-sm font-light">23.2.1</div>
        </div>
        <div className="flex items-center gap-1">
          <RrCalendarClock className="size-3" />
          <div className="text-sm font-light">23 h</div>
        </div>
      </div>
    </div>
  )
}
