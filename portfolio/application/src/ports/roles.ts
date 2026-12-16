export interface Roles {
  isSpecialist: (id: string) => Promise<boolean>
}
