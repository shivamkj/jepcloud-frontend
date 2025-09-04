// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

export const serviceLanguage = {
  Javascript: 1,
  Python: 2,
  Ruby: 3,
  GoLang: 3
}

export const proxyType = {
  loadBalancer: 1,
  host: 2
}

export const appSource = {
  git: 1,
  container: 2
}

export const serviceType = {
  allServices: 0,
  application: 1,
  staticSite: 2,
  postgresSQL: 3,
  inMemory: 4
}

export const registryProviders = {
  docker: 1,
  ghcr: 2,
  ecr: 3,
  acr: 4,
  harbor: 5,
  custom: 6
}

export const domainProvider = {
  cloudflare: 1,
  route53: 2
}

export const serviceStatus = {
  deploying: 1,
  running: 2,
  stopped: 3,
  down: 4
}

export const gitProviders = {
  github: 1,
  gitlab: 2,
  bitbucket: 3,
  azure: 4,
  gitea: 5
}
