// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useLocation } from '.'

export function getProjectId() {
  const { pathname } = useLocation()
  const match = /^\/(\d+)\//.exec(pathname)
  return match ? parseInt(match[1], 10) : 0
}
