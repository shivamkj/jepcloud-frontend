// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { DarkModeToggle } from 'core/dark-mode'
import './styles.css'

export default function TestPage() {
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
      <div className="fixed bottom-0 left-0 m-4 flex">
        <DarkModeToggle />
      </div>
    </div>
  )
}
