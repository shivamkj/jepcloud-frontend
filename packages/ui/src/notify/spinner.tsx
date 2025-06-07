// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { cva } from 'ui/utils'

export const spinnerVariants = cva('animate-spin rounded-full border-4 border-primary-800 border-t-transparent', {
  variants: {
    size: {
      default: 'size-8',
      sm: 'size-5',
      lg: 'size-14',
    },
  },
  defaultVariants: {
    size: 'default',
  },
})
interface SpinnerProps {
  size?: 'sm' | 'lg'
  className?: string
}

export function Spinner({ className, size }: SpinnerProps) {
  return <div className={spinnerVariants({ size, className })} />
}

export function SpinnerScreen() {
  return (
    <div className="flex items-center justify-center" style={{ marginTop: '15rem' }}>
      <Spinner size="lg" />
    </div>
  )
}
