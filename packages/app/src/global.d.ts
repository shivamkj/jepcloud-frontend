// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

interface Window {
  describeError: (error: unknown) => { message: string; description?: string }
  version: string
}
