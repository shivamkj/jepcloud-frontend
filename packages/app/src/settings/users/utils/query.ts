// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { wait } from 'core/utils'
import { mockUsers } from './mock-data'

export interface User {
  id: string
  name: string
  email: string
  role: string
  avatar?: string
}

export interface Team {
  id: string
  name: string
  description: string
  members: User[]
}

export async function getUsers(): Promise<User[]> {
  await wait(500)
  return [...mockUsers]
}

export async function createUser(userData: Omit<User, 'id'>): Promise<User> {
  await wait(500)

  const newUser: User = {
    id: `${mockUsers.length + 1}`,
    ...userData,
  }

  mockUsers.push(newUser)
  return newUser
}
