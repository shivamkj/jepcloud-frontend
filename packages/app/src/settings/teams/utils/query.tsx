// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { wait } from 'core/utils'
import { mockTeams, mockUsers } from './mock-data'

export const allTeamsKey = ['teams']

// src/types/index.ts
export interface User {
  id: string
  name: string
  email: string
  role: string
  avatar?: string
}

export interface TeamListing {
  id: string
  name: string
  description: string
  membersCount: number
}

export interface Team {
  id: string
  name: string
  description: string
  members: User[]
}

export async function getTeams(): Promise<TeamListing[]> {
  await wait(500)
  const list = mockTeams.map((r) => ({ ...r, membersCount: r.members.length }))
  return [...list]
}

export async function createTeam(teamData: Omit<Team, 'id' | 'members'>): Promise<Team> {
  await wait(500)

  const newTeam: Team = {
    id: `${mockTeams.length + 1}`,
    ...teamData,
    members: [],
  }

  mockTeams.push(newTeam)
  return newTeam
}

export async function addUserToTeam(teamId: string, userId: string): Promise<Team> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  const team = mockTeams.find((t) => t.id === teamId)
  const user = mockUsers.find((u) => u.id === userId)

  if (!team || !user) {
    throw new Error('Team or user not found')
  }

  // Check if user is already in the team
  if (!team.members.find((m) => m.id === userId)) {
    team.members.push(user)
  }

  return team
}
