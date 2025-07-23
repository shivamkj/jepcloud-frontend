// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

export interface DomainListing {
  id: string
  name: string
  provider: number
  updatedAt: string
}

export interface DomainDetails {
  id: string
  name: string
  provider: string
  subdomains: Subdomain[]
}

export interface Subdomain {
  id: string
  name: string
  // SSL details
  sslIssuer: string
  issuedAt: string
  expiresAt: string
}

export const DomainProvider = {
  CLOUDFLARE: 1,
  ROUTE_53: 2
}
