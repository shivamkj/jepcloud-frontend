// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { DarkModeToggleFloating } from 'fe/core/components/dark-mode'
import 'ui/styles.css'
import { DataTable } from './components/DataTable/DataTable'
import './styles.css'

const queryClient = new QueryClient()

export default function TablePage() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="container mx-auto h-screen p-6">
        <div className="mb-6">
          <h1 className="font-bold text-3xl text-gray-900">Advanced Data Table</h1>
          <p className="mt-2 text-gray-600">Double-click cells to edit, drag column borders to resize</p>
        </div>
        <div className="h-[calc(100vh-180px)]">
          <DataTable />
        </div>
      </div>
    </QueryClientProvider>
  )
}

export function TestPage() {
  return (
    <>
      <DataTable />
      <DarkModeToggleFloating />

    </>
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
