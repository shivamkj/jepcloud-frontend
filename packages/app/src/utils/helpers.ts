// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ErrorMessage, InternalError } from 'core/utils'

export function describeError(error: unknown): ErrorMessage {
  if (error instanceof InternalError) {
    return { message: capitalize(error.message), description: error.description ?? `Code: ${error.status}` }
  }

  console.error('Unexpected Error', error)
  return { message: 'Oops! Something went wrong', description: ' Please try again later.' }
}

function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}
