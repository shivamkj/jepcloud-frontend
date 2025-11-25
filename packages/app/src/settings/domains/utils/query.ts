// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { domainProvider } from 'app/shared/enums'
import { apiUrl } from 'app/shared/helpers'
import { domainsList } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { queryClient } from 'fe/core/react-query'
import { deletes, post } from 'fe/core/request'
import { getProjectId, navigate } from 'fe/core/routing'
import { toast } from 'fe/core/toast-manager'
import { DomainData } from '../new-domain'
import { SubDomainData } from '../new-sub-domain'

export async function createDomain(domain: DomainData) {
  const credJson = JSON.stringify(getCred(domain))
  await post(`${apiUrl}/p/${getProjectId()}/domain`, {
    name: domain.name,
    provider: domain.provider,
    email: domain.email,
    cred: Array.from(new TextEncoder().encode(credJson))
  })
  await queryClient.invalidateQueries({ queryKey: domainsList() })
  toast.success('Domain added successfully', { id: 'd583' })
  navigate(routes.domains)
}

export async function deleteDomain(id: number) {
  await deletes(`${apiUrl}/p/${getProjectId()}/domain/${id}`)
  await queryClient.invalidateQueries({ queryKey: domainsList() })
  toast.success('Domain deleted successfully', { id: id.toString() })
}

export async function createSubDomain(domainId: string, subdomain: SubDomainData) {
  await post(`${apiUrl}/p/${getProjectId()}/domain/sub`, { id: parseInt(domainId), ...subdomain })
  await queryClient.invalidateQueries({ queryKey: domainsList() })
  toast.success('Sub Domain added successfully', { id: 'd583' })
  navigate(routes.toDomainDetails(domainId as any as number))
}

export async function deleteSubDomain(id: number) {
  await deletes(`${apiUrl}/p/${getProjectId()}/domain/sub/${id}`)
  await queryClient.invalidateQueries({ queryKey: domainsList() })
  toast.success('Domain deleted successfully', { id: id.toString() })
}

function getCred(domain: DomainData) {
  switch (domain.provider) {
    case domainProvider.cloudflare:
      return domain.cloudflare
    case domainProvider.route53:
      return domain.route53
    default:
      throw new Error('invalid domain provider')
  }
}

export interface DomainList {
  id: number
  name: string
}

export function getProvider(provider: number): string {
  switch (provider) {
    case 1:
      return 'Cloudflare'
    case 2:
      return 'AWS Route 53'
    default:
      throw new Error('invalid domain name provider')
  }
}
