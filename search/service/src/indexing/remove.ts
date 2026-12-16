import type { Client } from 'typesense'

import { Errors }      from 'typesense'

export const removeDocument = async (client: Client, index: string, id: string): Promise<void> => {
  try {
    await client.collections(index).documents(id).delete()
  } catch (error) {
    if (!(error instanceof Errors.ObjectNotFound)) throw error
    await client.collections(index).retrieve()
  }
}
