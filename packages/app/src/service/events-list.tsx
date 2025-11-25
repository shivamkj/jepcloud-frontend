// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ApplicationHeader } from 'app/base-services/utils/header/app-header'
import { Application } from 'app/base-services/utils/query'
import { EventCard } from 'app/events/utils/event-card'
import { getEventsList } from 'app/shared/query-func'
import { eventsList } from 'app/shared/query-keys'
import { RenderQueryPage, useQuery } from 'fe/core/react-query'

const mockApplication: Application = {
  id: 'app-123',
  name: 'payment-service',
  type: 'api',
  source: 'github',
  status: 'running',
  branch: 'main',
  repository: 'company/payment-service',
  publicUrl: 'https://payment-api.example.com',
  privateUrl: 'http://payment-service.internal:8080',
  lastDeployedAt: '2024-01-15T10:30:00Z',
  environment: 'production'
}

export default function EventsPage() {
  const result = useQuery({ queryKey: eventsList(), queryFn: getEventsList })

  return (
    <RenderQueryPage
      result={result}
      render={(events) => (
        <div className="min-h-screen bg-gray-50">
          <ApplicationHeader application={mockApplication} />
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="rounded-lg shadow">
              <div className="p-6">
                <h2 className="mb-4 text-xl font-semibold text-gray-900">Deployment Events</h2>
                <div className="space-y-4">
                  {events.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    />
  )
}
