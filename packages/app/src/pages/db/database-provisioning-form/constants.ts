// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { InferType, s } from 'core/form'

/* eslint-disable @cspell/spellchecker */

export const dbFormSchema = s.object({
  name: s.string().minVal(3).maxVal(63),
  engine: s.enum(['postgresql', 'mysql']),
  version: s.string(),
  provider: s.enum(['aws', 'gcp', 'azure', 'digitalocean', 'neon']),
  region: s.string(),
  instanceCategory: s.string(),
  instanceType: s.string(),
  storage: s.number().minVal(10).maxVal(4000),
  iops: s.number().optional(),
  highAvailability: s.boolean(),
  haType: s.enum(['none', 'same-region', 'multi-region']),
  haNodes: s.number().minVal(0).maxVal(5),
  readReplicas: s.number().minVal(0).maxVal(5),
  automaticFailover: s.boolean(),
  secondaryRegion: s.string().optional(),
  backupRetention: s.string().optional(),
  backupWindow: s.string(),
  maintenanceWindow: s.string(),
  ipAllowlist: s.array(s.string()),
  tags: s.array(s.object({ key: s.string(), value: s.string() })),
})

export type DBFormValues = InferType<typeof dbFormSchema>

export const engineOptions = {
  postgresql: ['14', '13', '12', '11', '10'],
  mysql: ['8.0', '5.7', '5.6'],
}

export const regionOptions = {
  aws: ['us-east-1', 'us-west-2', 'eu-west-1', 'ap-southeast-1'],
  gcp: ['us-central1', 'europe-west1', 'asia-east1'],
  azure: ['eastus', 'westeurope', 'southeastasia'],
  digitalocean: ['nyc1', 'sfo2', 'ams3', 'sgp1'],
  neon: ['aws-us-east-1', 'aws-eu-central-1'],
}

export const instanceOptions = {
  aws: {
    'Shared CPU': ['db.t3.micro', 'db.t3.small', 'db.t3.medium', 'db.t3.large'],
    'General Purpose': ['db.m5.large', 'db.m5.xlarge', 'db.m5.2xlarge', 'db.m5.4xlarge'],
    'Memory Optimized': ['db.r5.large', 'db.r5.xlarge', 'db.r5.2xlarge', 'db.r5.4xlarge'],
    'Compute Optimized': ['db.c5.large', 'db.c5.xlarge', 'db.c5.2xlarge', 'db.c5.4xlarge'],
  },
  gcp: {
    'Shared CPU': ['db-f1-micro', 'db-g1-small'],
    Standard: ['db-n1-standard-1', 'db-n1-standard-2', 'db-n1-standard-4', 'db-n1-standard-8'],
    'High Memory': ['db-n1-highmem-2', 'db-n1-highmem-4', 'db-n1-highmem-8'],
    'High CPU': ['db-n1-highcpu-2', 'db-n1-highcpu-4', 'db-n1-highcpu-8'],
  },
  azure: {
    Basic: ['Basic', 'Basic 2', 'Basic 4'],
    'General Purpose': ['GP_Gen5_2', 'GP_Gen5_4', 'GP_Gen5_8', 'GP_Gen5_16'],
    'Memory Optimized': ['MO_Gen5_2', 'MO_Gen5_4', 'MO_Gen5_8', 'MO_Gen5_16'],
    'Business Critical': ['BC_Gen5_2', 'BC_Gen5_4', 'BC_Gen5_8', 'BC_Gen5_16'],
  },
  digitalocean: {
    Basic: ['db-s-1vcpu-1gb', 'db-s-1vcpu-2gb', 'db-s-2vcpu-4gb'],
    Professional: ['db-s-4vcpu-8gb', 'db-s-6vcpu-16gb', 'db-s-8vcpu-32gb'],
    Enterprise: ['db-s-16vcpu-64gb', 'db-s-24vcpu-128gb', 'db-s-32vcpu-192gb'],
  },
  neon: {
    'Free Tier': ['Free tier'],
    Standard: ['Standard-1', 'Standard-2', 'Standard-4'],
    Pro: ['Pro-1', 'Pro-2', 'Pro-4', 'Pro-8'],
    Enterprise: ['Enterprise-16', 'Enterprise-32', 'Enterprise-64'],
  },
}

export const estimatedCosts = {
  aws: {
    'db.t3.micro': 15,
    'db.t3.small': 30,
    'db.t3.medium': 60,
    'db.t3.large': 120,
    'db.m5.large': 120,
    'db.m5.xlarge': 240,
    'db.m5.2xlarge': 480,
    'db.m5.4xlarge': 960,
    'db.r5.large': 160,
    'db.r5.xlarge': 320,
    'db.r5.2xlarge': 640,
    'db.r5.4xlarge': 1280,
    'db.c5.large': 100,
    'db.c5.xlarge': 200,
    'db.c5.2xlarge': 400,
    'db.c5.4xlarge': 800,
  },
  gcp: {
    'db-f1-micro': 10,
    'db-g1-small': 25,
    'db-n1-standard-1': 100,
    'db-n1-standard-2': 180,
    'db-n1-standard-4': 360,
    'db-n1-standard-8': 720,
    'db-n1-highmem-2': 220,
    'db-n1-highmem-4': 440,
    'db-n1-highmem-8': 880,
    'db-n1-highcpu-2': 150,
    'db-n1-highcpu-4': 300,
    'db-n1-highcpu-8': 600,
  },
  azure: {
    Basic: 15,
    'Basic 2': 30,
    'Basic 4': 60,
    GP_Gen5_2: 100,
    GP_Gen5_4: 200,
    GP_Gen5_8: 400,
    GP_Gen5_16: 800,
    MO_Gen5_2: 150,
    MO_Gen5_4: 300,
    MO_Gen5_8: 600,
    MO_Gen5_16: 1200,
    BC_Gen5_2: 250,
    BC_Gen5_4: 500,
    BC_Gen5_8: 1000,
    BC_Gen5_16: 2000,
  },
  digitalocean: {
    'db-s-1vcpu-1gb': 15,
    'db-s-1vcpu-2gb': 25,
    'db-s-2vcpu-4gb': 50,
    'db-s-4vcpu-8gb': 100,
    'db-s-6vcpu-16gb': 200,
    'db-s-8vcpu-32gb': 400,
    'db-s-16vcpu-64gb': 800,
    'db-s-24vcpu-128gb': 1600,
    'db-s-32vcpu-192gb': 2400,
  },
  neon: {
    'Free tier': 0,
    'Standard-1': 20,
    'Standard-2': 40,
    'Standard-4': 80,
    'Pro-1': 100,
    'Pro-2': 200,
    'Pro-4': 400,
    'Pro-8': 800,
    'Enterprise-16': 1600,
    'Enterprise-32': 3200,
    'Enterprise-64': 6400,
  },
}
