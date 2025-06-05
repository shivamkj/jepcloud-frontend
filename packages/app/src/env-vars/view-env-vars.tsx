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
