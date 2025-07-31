// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/shared/route-paths'
import { apiUrl } from 'auth/auth'
import { queryClient, useQuery } from 'core/react-query'
import { get, post } from 'core/request'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { DomainData } from '../new-domain'
import { SubDomainData } from '../new-sub-domain'
import { DomainDetails, DomainProvider } from './types'

export const allDomainKey = ['domain']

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
  alert(JSON.stringify({ domainId, ...subdomain }))
  // await post(`${apiUrl}/domain/new/temp`, {
  //   name: subdomain.name
  // })
  // await queryClient.invalidateQueries({ queryKey: domainDetailsKey(domainId) })
  // toast.success('Sub Domain added successfully', { id: 'd583' })
  // navigate(routes.domains)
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
  return useQuery({ queryKey: domainDetailsKey(id), queryFn: (_) => get<any>(`${apiUrl}/domain/cert/${id}`) })
}

// Mock data for demonstration
export const mockDomain: DomainDetails = {
  id: '1',
  name: 'example.com',
  provider: 'Cloudflare',
  subdomains: [
    {
      id: '101',
      name: 'api.example.com',
      sslIssuer: "Let's Encrypt",
      issuedAt: '2023-06-10T00:00:00Z',
      expiresAt: '2023-09-10T00:00:00Z'
    },
    {
      id: '102',
      name: 'www.example.com',
      sslIssuer: "Let's Encrypt",
      issuedAt: '2023-05-15T00:00:00Z',
      expiresAt: '2023-08-15T00:00:00Z'
    },
    {
      id: '103',
      name: 'app.example.com',
      sslIssuer: "Let's Encrypt",
      issuedAt: '2023-07-01T00:00:00Z',
      expiresAt: '2023-10-01T00:00:00Z'
    }
  ]
}
