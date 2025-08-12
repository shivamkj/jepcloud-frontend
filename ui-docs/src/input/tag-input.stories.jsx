// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useState } from 'react'
import { TagInput } from 'ui/inputs/tag-input'

export default {
  title: 'Input/TagInput',
  component: TagInput,
  tags: ['autodocs'],
  parameters: { layout: 'centered' }
}

export const SelectDemo = {
  render: (_) => {
    const [servicePorts, setServicePorts] = useState([])

    return (
      <TagInput
        label="Service Ports"
        placeholder="Enter port numbers (3000, 8080, etc.)"
        initialTags={servicePorts}
        onTagsChange={setServicePorts}
        validator={(port) => {
          const num = parseInt(port, 10)
          return !isNaN(num) && num >= 1 && num <= 65535
        }}
        maxTags={30}
      />
    )
  },
  args: {}
}
