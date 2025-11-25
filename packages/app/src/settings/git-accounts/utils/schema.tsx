// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { gitProviders } from 'app/shared/enums'
import { AzureDevops } from 'fe/icons/custom/brands/azure-devops'
import { Bitbucket } from 'fe/icons/custom/brands/bitbucket'
import { Gitea } from 'fe/icons/custom/brands/gitea'
import { Github } from 'fe/icons/custom/brands/github'
import { Gitlab } from 'fe/icons/custom/brands/gitlab'

export const gitProviderNames = {
  [gitProviders.github]: 'GitHub',
  [gitProviders.gitlab]: 'GitLab',
  [gitProviders.bitbucket]: 'Bitbucket',
  [gitProviders.azure]: 'Azure DevOps',
  [gitProviders.gitea]: 'Gitea'
}

export const gitOptions = [
  { id: gitProviders.github, name: gitProviderNames[gitProviders.github], icon: <Github /> },
  { id: gitProviders.gitlab, name: gitProviderNames[gitProviders.gitlab], icon: <Gitlab /> },
  { id: gitProviders.bitbucket, name: gitProviderNames[gitProviders.bitbucket], icon: <Bitbucket /> },
  { id: gitProviders.azure, name: gitProviderNames[gitProviders.azure], icon: <AzureDevops /> },
  { id: gitProviders.gitea, name: gitProviderNames[gitProviders.gitea], icon: <Gitea /> }
]

export interface GitAccountsList {
  id: number
  accountName: string
  providerId: number
  expired: boolean
}
