'use server'

import * as operations from './api/operations.js'
import { session }     from '../session.js'

type Role = 'customer' | 'specialist'
async function account(owner: string, role: Role) {
  const { client, member } = await session()
  if (member.id !== owner || member.profile?.type !== role) throw new Error('Access denied')
  return client
}

export async function upload(owner: string, role: Role, name: string, type: string) {
  const client = await account(owner, role)
  return operations.upload(client, name, type)
}

export async function confirm(owner: string, role: Role, id: string) {
  const client = await account(owner, role)
  return operations.confirm(client, id)
}
