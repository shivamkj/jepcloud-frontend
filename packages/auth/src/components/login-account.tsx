// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ChevronRight, UserRound } from 'fe/icons/lucide-react'
import { Avatar } from 'fe/ui/basic/avatar'

interface AccountButtonProps {
  title: string
  onClick: React.MouseEventHandler<HTMLDivElement>
}

export function AccountButton({ title, onClick }: AccountButtonProps) {
  return (
    <div
      className="mt-3 flex cursor-pointer items-center justify-between rounded-lg border border-gray-200 p-2 text-left transition-colors hover:bg-gray-100"
      onClick={onClick}>
      <div className="flex items-center gap-3">
        <UserRound className="size-6 text-gray-700" />
        <p className="text-sm text-gray-900">{title}</p>
      </div>
      <ChevronRight className="size-5 text-gray-400" />
    </div>
  )
}

export interface Account {
  id: number
  name: string
  email: string
}

export function ExistingAccount({ account }: { account: Account }) {
  return (
    <div className="flex cursor-pointer items-center justify-between rounded-lg border border-gray-200 p-3 text-left transition-colors hover:bg-gray-50">
      <div className="flex items-center gap-3">
        <Avatar className="size-10" name={account.name} />
        <div>
          <p className="font-medium text-gray-900">{account.name}</p>
          <p className="text-sm text-gray-500">{account.email}</p>
        </div>
      </div>
      <ChevronRight className="size-5 text-gray-400" />
    </div>
  )
}
