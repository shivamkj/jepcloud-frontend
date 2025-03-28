// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { AnglesUpDown } from 'icons/custom/angles-up-down'
import { Button } from 'ui/core/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from 'ui/interactive/collapsible'

export default {
  title: 'Interactive/Collapsible',
  component: Collapsible,
  subcomponents: { CollapsibleTrigger, CollapsibleContent },
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}

export const CollapsibleDemo = {
  render: (_) => (
    <Collapsible className="flex w-96 flex-col gap-y-2">
      <div className="flex items-center justify-between gap-x-4 px-4">
        <h4 className="text-sm font-semibold">Collapsible Demo</h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm" className="w-9 p-0">
            <AnglesUpDown className="size-4" />
            <span className="sr-only">Toggle</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-4 py-3 font-mono text-sm">Always Open</div>
      <CollapsibleContent className="flex flex-col gap-y-2">
        <div className="rounded-md border px-4 py-3 font-mono text-sm">Optional 1</div>
        <div className="rounded-md border px-4 py-3 font-mono text-sm">Optional 2</div>
      </CollapsibleContent>
    </Collapsible>
  ),
  args: {},
}
