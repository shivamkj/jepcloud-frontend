// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Select, SelectRaw } from 'ui/inputs/select'

export default {
  title: 'Input/Select',
  component: SelectRaw,
  subcomponents: { Select },
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}

export const SelectDemo = {
  render: (_) => (
    <SelectRaw
      triggerClass="min-w-72"
      options={[
        { label: 'Apple', value: 0 },
        { label: 'Banana', value: 1 },
        { label: 'Blueberry', value: 2 },
        { label: 'Grapes', value: 3 },
        { label: 'Pineapple', value: 4 },
      ]}
      label="Select a fruit"
    />
  ),
  args: {},
}
