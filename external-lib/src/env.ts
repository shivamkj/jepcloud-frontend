// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { parse } from 'dotenv'

export function parseEnvFile(fileContent: string): Record<string, string> {
  return parse(fileContent)
}
