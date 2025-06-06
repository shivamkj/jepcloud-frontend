// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { EnvironmentVariablesManager } from './utils/mutli-env-manage'

export default function ViewEnvVars() {
  return (
    <EnvironmentVariablesManager
      mode="edit"
      projectId="394994"
      environments={[
        { id: 'dev', name: 'Dev' },
        { id: 'staging', name: 'Staging' },
        { id: 'prod', name: 'Prod' },
      ]}
    />
  )
}
