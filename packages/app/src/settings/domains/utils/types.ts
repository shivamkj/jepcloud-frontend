// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

export interface DomainListing {
  id: string
  name: string
  provider: number
  updatedAt: string
}

export interface DomainDetails {
  domain: {
    name: string
    provider: number
  }
  subdomains: Subdomain[] | undefined
}

export interface Subdomain {
  id: string
  name: string
  // SSL details
  issuer: number
  issued: number
  expires: number
}

export const DomainProvider = {
  CLOUDFLARE: 1,
  ROUTE_53: 2
}
