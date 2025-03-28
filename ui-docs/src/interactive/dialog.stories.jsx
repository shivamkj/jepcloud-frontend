// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Dialog, DialogClose, DialogContent, DialogTrigger } from 'ui/interactive/dialog'

export default {
  title: 'Interactive/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}

export const CollapsibleDemo = {
  render: (_) => (
    <Dialog>
      <DialogTrigger>My trigger</DialogTrigger>
      <DialogContent center className="m-4 rounded bg-gray-10 p-4">
        <h1>My dialog heading</h1>
        <p>My dialog description</p>
        <DialogClose>Close</DialogClose>
      </DialogContent>
    </Dialog>
  ),
  args: {},
}
