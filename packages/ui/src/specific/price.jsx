// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { clsx } from 'ui/utils'

// TODO: UNUSED COMPONENT

export function Price({ perMo, perHr, orientation = 'horizontal', className }) {
  return (
    <div
      className={clsx(
        orientation == 'vertical' ? 'flex flex-col' : 'flex flex-row items-baseline justify-center gap-2',
        className
      )}>
      <div>
        <span className="inline-block align-super text-sm">$</span>
        <span className="text-2xl font-semibold">{perMo}</span>/mo
      </div>
      <div className="text-sm">
        ${perHr} <span className="text-xs">/hr</span>
      </div>
    </div>
  )
}
