// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { serviceType } from 'app/shared/enums'
import { servicesList } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { RenderQueryPage, useQuery } from 'fe/core/react-query'
import { navigate } from 'fe/core/routing'
import { Clock, PlusCircle, Search, Server } from 'fe/icons/lucide-react'
import { Button } from 'fe/ui/basic/button'
import { Input } from 'fe/ui/inputs/input'
import { useState } from 'react'
import { getServicesList } from './utils/query'
import { ServiceCard } from './utils/service-card'

const categoryFilters: { id: number; name: string; icon: React.ReactNode }[] = [
  { id: serviceType.allServices, name: 'All Services', icon: <Server className="size-5" /> },
  { id: serviceType.application, name: 'Backend Application', icon: <Server className="size-5" /> },
  { id: serviceType.staticSite, name: 'Static Site', icon: <Clock className="size-5" /> },
  { id: serviceType.postgresSQL, name: 'PostgresSQL DB', icon: <Clock className="size-5" /> },
  { id: serviceType.inMemory, name: 'InMemory DB', icon: <Clock className="size-5" /> }
]

export default function ServiceListing() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<number>(serviceType.allServices)

  const queryResult = useQuery({ queryKey: servicesList(activeCategory, searchQuery), queryFn: getServicesList })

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
