// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import React, { forwardRef } from 'react'

type SwitchSize = 'md' | 'lg'
type SwitchColor = 'primary' | 'success' | 'danger' | 'warning' | 'info'

interface SwitchProps {
  id?: string
  defaultChecked?: boolean
  checked?: boolean
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  size?: SwitchSize
  color?: SwitchColor
  readOnly?: boolean
  disabled?: boolean
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ size = 'md', color = 'primary', readOnly, disabled, ...props }, ref) => {
    return (
      <label className="inline-flex cursor-pointer items-center">
        {/* eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing */}
        <input type="checkbox" value="" className="peer sr-only" ref={ref} {...props} disabled={readOnly || disabled} />
        <div
          className={`peer relative ${getSize(size)} ${getColor(color)} rounded-full bg-gray-200 after:absolute after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full peer-checked:after:border-white`}
          style={{ opacity: disabled ? 0.5 : undefined }}
        />
      </label>
    )
  }
)

function getSize(size: SwitchSize) {
  switch (size) {
    case 'lg':
      return 'w-14 h-7 after:w-6 after:h-6 after:start-[4px] after:top-[2px]'
    default:
      return 'w-11 h-6 after:w-5 after:h-5 after:start-[2px] after:top-[2px]'
  }
}

function getColor(color: SwitchColor) {
  switch (color) {
    case 'success':
      return 'peer-checked:bg-green-500'
    case 'danger':
      return 'peer-checked:bg-red-500'
    case 'warning':
      return 'peer-checked:bg-yellow-500'
    case 'info':
      return 'peer-checked:bg-gray-500'
    default:
      return 'peer-checked:bg-primary-600'
  }
}
