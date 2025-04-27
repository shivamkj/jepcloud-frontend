// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import React, { forwardRef, useEffect, useState } from 'react'

type SwitchSize = 'sm' | 'md' | 'lg'
type SwitchColor = 'primary' | 'success' | 'danger' | 'warning' | 'info'

interface SwitchProps {
  id?: string
  defaultChecked?: boolean
  checked?: boolean
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  size?: SwitchSize
  color?: SwitchColor
  disabled?: boolean
}

// Styling with className won't work, styling limited to variant exposed by props

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ size = 'md', color = 'primary', disabled = false, checked, defaultChecked, onChange, ...rest }, ref) => {
    const [isChecked, setIsChecked] = useState<boolean>(checked ?? defaultChecked ?? false)

    useEffect(() => {
      if (checked !== undefined) {
        setIsChecked(checked)
      }
    }, [checked])

    function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
      if (checked === undefined) {
        setIsChecked(event.target.checked)
      }
      onChange?.(event)
    }

    const sizeStyles = getSizeStyles(size)

    return (
      <label className={`inline-flex items-center ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}>
        <input
          type="checkbox"
          className="sr-only"
          checked={isChecked}
          onChange={handleChange}
          disabled={disabled}
          ref={ref}
          {...rest}
        />
        <div
          className={`relative flex items-center ${sizeStyles.switch} rounded-full transition-colors duration-200 ${
            isChecked ? getColorStyles(color) : 'bg-gray-300'
          }`}>
          <span
            className={`absolute left-0.5 ${sizeStyles.thumb} rounded-full bg-white shadow-md transition-transform duration-200 ease-in-out ${
              isChecked ? sizeStyles.translateX : 'translate-x-0'
            }`}
          />
        </div>
      </label>
    )
  }
)

function getSizeStyles(size: SwitchSize) {
  switch (size) {
    case 'sm':
      return {
        switch: 'w-8 h-4',
        thumb: 'w-3 h-3',
        translateX: 'translate-x-4',
        label: 'text-sm',
      }
    case 'lg':
      return {
        switch: 'w-14 h-7',
        thumb: 'w-6 h-6',
        translateX: 'translate-x-7',
        label: 'text-lg',
      }
    default:
      return {
        switch: 'w-11 h-6',
        thumb: 'w-5 h-5',
        translateX: 'translate-x-5',
        label: 'text-base',
      }
  }
}

function getColorStyles(color: SwitchColor) {
  switch (color) {
    case 'success':
      return 'bg-green-500'
    case 'danger':
      return 'bg-red-500'
    case 'warning':
      return 'bg-yellow-500'
    case 'info':
      return 'bg-gray-500'
    default:
      return 'bg-primary-600'
  }
}
