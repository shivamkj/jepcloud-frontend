// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { gitProviders } from 'app/shared/enums'
import { AzureDevops } from 'icons/custom/brands/azure-devops'
import { Bitbucket } from 'icons/custom/brands/bitbucket'
import { Gitea } from 'icons/custom/brands/gitea'
import { Github } from 'icons/custom/brands/github'
import { Gitlab } from 'icons/custom/brands/gitlab'

export const gitOptions = [
  { id: gitProviders.github, name: 'GitHub', icon: <Github /> },
  { id: gitProviders.gitlab, name: 'GitLab', icon: <Gitlab /> },
  { id: gitProviders.bitbucket, name: 'Bitbucket', icon: <Bitbucket /> },
  { id: gitProviders.azure, name: 'Azure DevOps', icon: <AzureDevops /> },
  { id: gitProviders.gitea, name: 'Gitea', icon: <Gitea /> }
]
