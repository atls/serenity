'use server'

import type { CreateProjectInput }     from '@serenity/api/serenity/public'

import { revalidatePath }              from 'next/cache'

import { CreateCabinetDraftDocument }  from '@serenity/api/serenity/public'
import { UpdateCabinetDraftDocument }  from '@serenity/api/serenity/public'
import { ConfirmCabinetPhotoDocument } from '@serenity/api/serenity/public'
import { CabinetPhotoUploadDocument }  from '@serenity/api/serenity/public'
import { validBudget }                 from '@collaboration/client/project/draft'

import { session }                     from '../session.js'
import { ownedDraft }                  from './owned-draft.js'

async function customer(owner: string) {
  const { client, member } = await session()
  if (member.id !== owner || member.profile?.type !== 'customer') throw new Error('Access denied')
  return client
}

export async function upload(owner: string, name: string, type: string) {
  const client = await customer(owner)
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(type)) throw new Error('Invalid image')
  const { data } = await client.mutate({
    mutation: CabinetPhotoUploadDocument,
    variables: { input: { name, type } },
  })
  if (!data?.createUpload.result) throw new Error('Upload unavailable')
  return data.createUpload.result
}

export async function confirm(owner: string, id: string) {
  const client = await customer(owner)
  const { data } = await client.mutate({
    mutation: ConfirmCabinetPhotoDocument,
    variables: { input: { id } },
  })
  return data?.confirmUpload.result.id === id
}

export async function save(owner: string, id: string | null, input: CreateProjectInput) {
  const client = await customer(owner)
  const {
    categoryId,
    address,
    name,
    budget,
    photos,
    legalEntitiesOnly,
    worksheet,
    description,
    beginningOfWork,
  } = input
  if (
    !categoryId ||
    !address.trim() ||
    !name.trim() ||
    !validBudget(budget) ||
    beginningOfWork !== 'soon'
  )
    return null
  const fields = {
    name: name.trim(),
    address: address.trim(),
    budget,
    photos,
    legalEntitiesOnly,
    worksheet,
    description,
    beginningOfWork,
  }
  if (id === null) {
    const { data } = await client.mutate({
      mutation: CreateCabinetDraftDocument,
      variables: { input: { ...fields, categoryId } },
    })
    const saved = data?.createProject.result
    return saved?.status === 'draft' ? saved.id : null
  }
  const draft = await ownedDraft(client, owner, id)
  if (draft?.category.id !== categoryId) return null
  const { data } = await client.mutate({
    mutation: UpdateCabinetDraftDocument,
    variables: { input: { ...fields, id } },
  })
  const saved = data?.updateProject.result
  if (saved?.status !== 'draft' || saved.id !== id) return null
  revalidatePath(`/projects/${encodeURIComponent(id)}/edit`)
  return saved.id
}
