// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { DarkModeToggleFloating } from 'core/dark-mode'
import { init } from 'core/init'
import 'ui/styles.css'
import './styles.css'

init(<TestPage />)

export function TestPage() {
  return (
    <Frame>
      <div></div>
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
