// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

// Mock data for instance types

export interface Instance {
  id: string
  name: string
  specs: {
    cpu: string
    memory: string
    storage: string
  }
  price: {
    hourly: number
    monthly: number
  }
}

// Helper function to generate more instance types
function generateInstances(category: string, count: number): Instance[] {
  const sizes = ['XS', 'S', 'M', 'L', 'XL', '2XL', '4XL', '8XL']
  const cpuOptions = ['1', '2', '4', '8', '16', '32', '64']
  const memoryOptions = ['1', '2', '4', '8', '16', '32', '64', '128', '256']
  const storageOptions = ['20', '40', '80', '160', '320', '640']

  return Array.from({ length: count }, (_, i) => {
    const sizeIndex = Math.min(i % sizes.length, sizes.length - 1)
    const cpuIndex = Math.min(Math.floor(i / 2) % cpuOptions.length, cpuOptions.length - 1)
    const memoryIndex = Math.min(Math.floor(i / 1.5) % memoryOptions.length, memoryOptions.length - 1)
    const storageIndex = Math.min(Math.floor(i / 2) % storageOptions.length, storageOptions.length - 1)

    const hourlyPrice = (0.01 * (cpuIndex + 1) * (memoryIndex + 1)) / 4

    return {
      id: `${category}-${i + 1}`,
      name: `${category.charAt(0).toUpperCase() + category.slice(1)} ${sizes[sizeIndex]}`,
      specs: {
        cpu: `${cpuOptions[cpuIndex]} vCPU`,
        memory: `${memoryOptions[memoryIndex]} GB`,
        storage: `${storageOptions[storageIndex]} GB SSD`,
      },
      price: {
        hourly: hourlyPrice,
        monthly: Math.round(hourlyPrice * 720 * 100) / 100,
      },
      provider: 'Multi-cloud',
    }
  })
}

const mockInstanceTypes: Record<string, Instance[]> = {
  shared: generateInstances('shared', 12),
  dedicated: generateInstances('dedicated', 12),
  memory: generateInstances('memory', 12),
  compute: generateInstances('compute', 12),
  database: generateInstances('database', 12),
}

// Generate more advanced instance types
function generateAdvancedInstances(provider: string, prefix: string, count: number): Instance[] {
  const families = ['t', 'm', 'c', 'r', 'i', 'd', 'z']
  const generations = ['2', '3', '4', '5', '6']
  const sizes = ['nano', 'micro', 'small', 'medium', 'large', 'large', '2large', '4large', '8large', '16large']

  return Array.from({ length: count }, (_, i) => {
    const familyIndex = i % families.length
    const genIndex = Math.floor(i / families.length) % generations.length
    const sizeIndex = Math.floor(i / (families.length * generations.length)) % sizes.length

    const family = families[familyIndex]
    const gen = generations[genIndex]
    const size = sizes[sizeIndex]

    const cpuCount = Math.max(1, sizeIndex)
    const memoryGB = Math.pow(2, Math.min(sizeIndex, 8))

    const hourlyPrice = (0.01 * (familyIndex + 1) * (genIndex + 1) * (sizeIndex + 1)) / 10

    return {
      id: `${prefix}-${family}${gen}-${size}`,
      name: `${prefix}.${family}${gen}.${size}`,
      specs: {
        cpu: `${cpuCount} vCPU`,
        memory: `${memoryGB} GB`,
        storage: provider === 'AWS' ? 'EBS only' : 'Configurable',
      },
      price: {
        hourly: hourlyPrice,
        monthly: Math.round(hourlyPrice * 720 * 100) / 100,
      },
      provider: provider,
    }
  })
}

// Mock advanced instance types for different providers
const mockAdvancedInstanceTypes: Record<string, Instance[]> = {
  aws: generateAdvancedInstances('AWS', 'a', 30),
  gcp: generateAdvancedInstances('GCP', 'n', 25),
  azure: generateAdvancedInstances('Azure', 'vm', 20),
  digital_ocean: generateAdvancedInstances('Digital Ocean', 'do', 15),
}

// Simulate API calls with a delay
export async function fetchInstanceTypes(category: string): Promise<Instance[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockInstanceTypes[category]), 500)
  })
}

export async function fetchAdvancedInstanceTypes(
  provider: string,
  searchQuery: string | undefined
): Promise<Instance[]> {
  let instanceTypes = mockAdvancedInstanceTypes[provider]
  if (searchQuery != null) {
    instanceTypes = instanceTypes.filter(
      (instance) =>
        instance.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        instance.id.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }
  return new Promise((resolve) => {
    setTimeout(() => resolve(instanceTypes), 500)
  })
}
