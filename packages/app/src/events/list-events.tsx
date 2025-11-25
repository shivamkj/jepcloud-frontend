// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { getEventsList } from 'app/shared/query-func'
import { eventsList } from 'app/shared/query-keys'
import { RenderQueryPage, useQuery } from 'fe/core/react-query'
import { RefreshCw } from 'fe/icons/lucide-react'
import { Button } from 'fe/ui/basic/button'
import { EventCard } from './utils/event-card'

export default function EventsPage() {
  const result = useQuery({ queryKey: eventsList(), queryFn: getEventsList })

  return (
    <RenderQueryPage
      result={result}
      render={(events) => (
        <div className="container mx-auto max-w-7xl p-6">
          <div className="flex flex-col space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-medium tracking-tight">Platform Events</h1>
              <Button
                onClick={result.refetch as React.MouseEventHandler<HTMLButtonElement>}
                variant="outline"
                size="sm">
                <RefreshCw className="mr-2 size-4" />
                Refresh
              </Button>
            </div>

            <div className="space-y-4">
              {events.map((event) => (
                <EventCard key={event.id} event={event} showBadges />
              ))}
            </div>
          </div>
        </div>
      )}
    />
  )
}
