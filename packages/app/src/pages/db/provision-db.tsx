// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { DatabaseProvisioningForm } from './database-provisioning-form'

export function ProvisionDB() {
  function handleCreateDatabase(data: any) {
    console.log('Creating database with data:', data)
    // Here you would call your API to create the database
    alert('Database creation initiated!')
  }

  return <DatabaseProvisioningForm onSubmit={handleCreateDatabase} />
}
