// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/shared/helpers'
import { routes } from 'app/shared/route-paths'
import { queryClient, useQuery } from 'core/react-query'
import { get, post } from 'core/request'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { DomainData } from '../new-domain'
import { SubDomainData } from '../new-sub-domain'
import { DomainDetails, DomainProvider } from './types'

export const allDomainKey = ['domain']
export const domainSelectKey = ['domain', 'select']

export function domainKey(id: string) {
  return ['domain', id]
}

export function domainDetailsKey(id: string) {
  return ['domain', 'cert', id]
}

export async function createDomain(domain: DomainData) {
  await post(`${apiUrl}/domain`, {
    name: domain.name,
    provider: domain.provider,
    email: domain.email,
    cred: getCred(domain)
  })
  await queryClient.invalidateQueries({ queryKey: allDomainKey })
  toast.success('Domain added successfully', { id: 'd583' })
  navigate(routes.domains)
}

export async function createSubDomain(domainId: string, subdomain: SubDomainData) {
  await post(`${apiUrl}/domain/sub`, { id: parseInt(domainId), ...subdomain })
  await queryClient.invalidateQueries({ queryKey: allDomainKey })
  toast.success('Sub Domain added successfully', { id: 'd583' })
  navigate(routes.toDomainDetails(domainId as any as string))
}

function getCred(domain: DomainData) {
  switch (domain.provider) {
    case DomainProvider.CLOUDFLARE:
      return domain.cloudflare
    case DomainProvider.ROUTE_53:
      return domain.route53
    default:
      throw new Error('invalid domain provider')
  }
}

export function getDomainDetails(id: string) {
  return useQuery({ queryKey: domainDetailsKey(id), queryFn: (_) => get<DomainDetails>(`${apiUrl}/domain/${id}`) })
}

export async function selectSubdomains() {
  const subDomains = await get<{ id: string; name: string }[]>(`${apiUrl}/domain/select`)
  const options = []
  for (const domain of subDomains) {
    options.push({ label: domain.name, value: domain.id })
  }
  return options
}
