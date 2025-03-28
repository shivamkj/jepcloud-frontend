// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { RrCircle } from 'icons/rr/fi-rr-circle'
import { MenuContent, MenuItem, MenuLabel, MenuSeparator, MenuTrigger } from 'ui/interactive/menu'
import { MultiStepProcess } from 'ui/interactive/stepper'

export default {
  title: 'Interactive/MultiStepProcess',
  component: MultiStepProcess,
  subcomponents: { MenuLabel, MenuContent, MenuItem, MenuTrigger, MenuSeparator },
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}

const steps = [
  {
    id: 'step1',
    title: 'Personal Information',
    icon: <RrCircle className="size-5" />,
    content: <div>Personal Information Form</div>,
  },
  {
    id: 'step2',
    title: 'Contact Details',
    icon: <RrCircle className="size-5" />,
    content: <div>Contact Details Form</div>,
  },
  {
    id: 'step3',
    title: 'Review',
    icon: <RrCircle className="size-5" />,
    content: <div>Review Information</div>,
  },
]

export const DropdownMenuDemo = {
  render: (_) => (
    <main className="flex min-w-[1000px] flex-col items-center justify-center p-24">
      <h1 className="mb-8 text-4xl font-semibold">Multi-Step Process</h1>
      <MultiStepProcess steps={steps} />
    </main>
  ),
}
