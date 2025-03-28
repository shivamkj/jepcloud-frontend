// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Button } from 'ui/core/button'
import { Input } from 'ui/inputs/input'
import { Popover, PopoverContent, PopoverTrigger } from 'ui/interactive/popover'

export default {
  title: 'Interactive/Popover',
  component: Popover,
  subcomponents: { PopoverContent, PopoverTrigger },
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}

export const CollapsibleDemo = {
  render: (_) => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-4">
        <div className="grid gap-4">
          <div className="flex flex-col gap-y-2">
            <h4 className="font-medium leading-none">Dimensions</h4>
            <p className="text-sm">Set the dimensions for the layer.</p>
          </div>
          <div className="grid gap-2">
            <div className="grid grid-cols-3 items-center gap-4">
              <label htmlFor="width">Width</label>
              <Input id="width" defaultValue="100%" wrapClass="col-span-2" className="h-8" />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <label htmlFor="maxWidth">Max. width</label>
              <Input id="maxWidth" defaultValue="300px" wrapClass="col-span-2" className="h-8" />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <label htmlFor="height">Height</label>
              <Input id="height" defaultValue="25px" wrapClass="col-span-2" className="h-8" />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <label htmlFor="maxHeight">Max. height</label>
              <Input id="maxHeight" defaultValue="none" wrapClass="col-span-2" className="h-8" />
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  ),
  args: {},
}
