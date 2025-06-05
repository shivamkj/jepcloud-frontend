// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import logoSvg from '@assets/logo.svg'
import { DarkModeToggle } from 'core/components/dark-mode'
import { useMutation, UseMutationOptions } from 'core/react-query'
import { Button } from 'ui/basic/button'

interface Props {
  logoutOptions: UseMutationOptions
}

export function Header({ logoutOptions }: Props) {
  const { mutate, isPending } = useMutation(logoutOptions)

  return (
    <header className="relative inset-x-0 top-0 shadow-md">
      <div className="container mx-auto flex items-center p-4">
        <div className="flex items-center gap-x-2">
          <img src={logoSvg} alt="Logo" className="size-10" />
          <span className="text-xl font-semibold text-gray-800">JEPCLOUD</span>
        </div>

        <div className="grow" />

        <DarkModeToggle />
        <Button variant="outline" size="sm" className="ml-4 text-sm" onClick={(_) => mutate()} loading={isPending}>
          Sign Out
        </Button>
      </div>
    </header>
  )
}
