// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useLocation } from '.'

export function getProjectId() {
  const { pathname } = useLocation()
  const match = pathname.match(/^\/(\d+)\//)
  return match ? parseInt(match[1], 10) : 0
}
