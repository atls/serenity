export interface ProfileActions {
  upload: (name: string, type: string) => Promise<{ id: string; url: string }>
  save: (
    details: {
      firstName: string
      lastName: string
      address: string
      phone: string
      website?: string
    },
    uploadId?: string,
    extension?: FormData
  ) => Promise<boolean | 'incomplete' | 'partial'>
}
