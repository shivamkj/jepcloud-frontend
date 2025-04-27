// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useQuery } from 'core/react-query'
import { Clock, Database, Globe, Search, Server } from 'icons/lucide-react'
import { useState } from 'react'
import { Button } from 'ui/core/button'
import { Input } from 'ui/inputs/input'
import CreateServiceMenu from './components/create-service-menu'
import { fetchServices, ServiceCategory } from './components/service'
import { ServiceCard } from './components/service-card'

export default function ServiceListing() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'all'>('all')

  const {
    data: services = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ['services'],
    queryFn: fetchServices,
  })

  const categories: { id: ServiceCategory | 'all'; name: string; icon: React.ReactNode }[] = [
    { id: 'all', name: 'All Services', icon: <Server className="size-5" /> },
    { id: 'database', name: 'Databases', icon: <Database className="size-5" /> },
    { id: 'backend', name: 'Backend Services', icon: <Server className="size-5" /> },
    { id: 'static', name: 'Static Sites', icon: <Globe className="size-5" /> },
    { id: 'cron', name: 'Background Jobs', icon: <Clock className="size-5" /> },
  ]

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory === 'all' || service.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <>
      <div className="mb-8 flex flex-col items-start justify-between md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900 dark:text-white">Cloud Services</h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">Deploy and manage your infrastructure with ease</p>
        </div>
        <CreateServiceMenu />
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

      <div className="mb-6 flex gap-2 overflow-x-auto pb-4">
        {categories.map((category) => (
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

      {isLoading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-64 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800"></div>
          ))}
        </div>
      ) : error ? (
        <div className="py-12 text-center">
          <p className="text-red-500">Error loading services. Please try again later.</p>
        </div>
      ) : filteredServices.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-gray-500 dark:text-gray-400">
            No services found. Try adjusting your search or create a new service.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )}
    </>
  )
}
