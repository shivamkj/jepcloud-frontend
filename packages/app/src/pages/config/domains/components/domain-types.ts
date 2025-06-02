// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

export interface SSLCertificate {
  id: string
  provider: string
  issuedAt: string
  expiresAt: string
  status: 'active' | 'expiring-soon' | 'expired'
  autoRenewal: boolean
  lastRenewal: string
}

export interface Subdomain {
  id: string
  name: string
  type: string
  value: string
  sslCertificate?: SSLCertificate
}

export interface Domain {
  id: string
  name: string
  registrar: string
  updatedAt: string
}

export interface DomainDetails {
  id: string
  name: string
  registrar: string
  status: string
  createdAt: string
  expiresAt: string
  autoRenew: boolean
  subdomains: Subdomain[]
}
