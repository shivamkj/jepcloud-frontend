// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { queryKeys } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { RenderQueryPage, useQuery } from 'core/react-query'
import { navigate } from 'core/routing'
import { Clock, PlusCircle, Search, Server } from 'icons/lucide-react'
import { useState } from 'react'
import { Button } from 'ui/basic/button'
import { Input } from 'ui/inputs/input'
import { ServiceCategory } from './utils/service'
import { ServiceCard } from './utils/service-card'

export default function ServiceListing() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'all'>('all')

  const queryResult = useQuery(queryKeys.services.list(activeCategory, searchQuery))

  const categoryFilters: { id: ServiceCategory | 'all'; name: string; icon: React.ReactNode }[] = [
    { id: 'all', name: 'All Services', icon: <Server className="size-5" /> },
    { id: 'backend', name: 'Backend Services', icon: <Server className="size-5" /> },
    { id: 'cron', name: 'Background Jobs', icon: <Clock className="size-5" /> }
  ]

  return (
    <>
      <div className="mb-8 flex flex-col items-start justify-between md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900 dark:text-white">Cloud Services</h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">Deploy and manage your infrastructure with ease</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => navigate(routes.newService)}>
          <PlusCircle className="mr-2 size-4" />
          Add New Service
        </Button>
      </div>

      <div className="mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search services..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <RenderQueryPage
        result={queryResult}
        render={(allServices) => (
          <>
            <div className="mb-6 flex gap-2 overflow-x-auto pb-4">
              {categoryFilters.map((category) => (
                <Button
                  key={category.id}
                  variant={activeCategory === category.id ? 'default' : 'outline'}
                  className="flex items-center whitespace-nowrap"
                  size="sm"
                  onClick={() => setActiveCategory(category.id)}>
                  {category.icon}
                  <span className="ml-2">{category.name}</span>
                </Button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {allServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </>
        )}
      />
    </>
  )
}
