// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Team, User } from './query'

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    email: 'alex@example.com',
    role: 'Admin',
    avatar: 'https://i.pravatar.cc/150?u=alex',
  },
  {
    id: '2',
    name: 'Sarah Williams',
    email: 'sarah@example.com',
    role: 'Member',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
  },
  {
    id: '3',
    name: 'Michael Brown',
    email: 'michael@example.com',
    role: 'Member',
    avatar: 'https://i.pravatar.cc/150?u=michael',
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily@example.com',
    role: 'Guest',
    avatar: 'https://i.pravatar.cc/150?u=emily',
  },
]

// Mock Teams
export const mockTeams: Team[] = [
  {
    id: '1',
    name: 'Engineering',
    description: 'Frontend and backend development team',
    members: [mockUsers[0], mockUsers[2]],
  },
  {
    id: '2',
    name: 'Design',
    description: 'UI/UX design and creative team',
    members: [mockUsers[1]],
  },
  {
    id: '3',
    name: 'Marketing',
    description: 'Marketing and growth team',
    members: [mockUsers[3], mockUsers[1]],
  },
]
