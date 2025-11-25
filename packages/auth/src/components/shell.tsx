// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import logoSvg from '@assets/logo.svg'
import { DarkModeToggleFloating } from 'fe/core/components/dark-mode'
import { Card } from 'fe/ui/basic/card'
import { clsx } from 'fe/ui/utils'

interface _ShellProps {
  children: React.ReactNode
  className?: string
}

export function Shell({ children, className }: _ShellProps) {
  return (
    <section className="mx-auto flex h-screen max-w-md flex-col items-center justify-center">
      <div className="mb-6 flex items-center">
        <img className="mr-2 inline size-10" src={logoSvg} />
        <span className="text-2xl font-semibold text-gray-900">JEPCLOUD</span>
      </div>
      <Card className={clsx('max-w-xl p-7 text-center', className)}>{children}</Card>
      <DarkModeToggleFloating />
    </section>
  )
}
