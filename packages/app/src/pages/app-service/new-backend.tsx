// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { SectionCard } from 'ui/core/card'
import { InstanceSelector } from './instance-selector'

export default function NewBackendPage() {
  return (
    <SectionCard title="Instance Size">
      <InstanceSelector />
    </SectionCard>
  )
}
