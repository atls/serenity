import { InvalidCompanyError } from '../errors/invalid-company.js'
import { FormOfWork }          from './FormOfWork.js'
import { Interaction }         from './Interaction.js'

export class Company extends Interaction {
  formOfWork: FormOfWork = FormOfWork.company

  name: string

  numberOfEmployees: string

  constructor(name: string, numberOfEmployees: string) {
    super()

    this.name = name
    this.numberOfEmployees = numberOfEmployees
  }

  static register(name?: string, size?: string) {
    const company = name?.trim()
    const employees = size?.trim()
    if (!company || !employees) throw new InvalidCompanyError()
    return new Company(company, employees)
  }
}
