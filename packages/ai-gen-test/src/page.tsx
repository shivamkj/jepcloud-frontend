// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { DarkModeToggleFloating } from 'core/components/dark-mode'
import 'ui/styles.css'
import './styles.css'

export function TestPage() {
  return (
    <Frame>
      <DarkModeToggleFloating />
    </Frame>
  )
}

function Frame({ children }: React.ComponentProps<'div'>) {
  return (
    <div className="flex w-full items-center justify-center p-16">
      {children}
      <DarkModeToggleFloating />
    </div>
  )
}
