import type { ComponentProps } from 'react'
import type Reviews            from '@fragments/reviews'

export interface PortfolioImage {
  id: string
  url: string
}
interface Category {
  id: string
  name: string
}

export interface SpecialistDetail {
  id?: string
  specialisation?: { main?: Category[]; additional?: Category[] }
  description?: string
  interaction?: { name?: string; formOfWork?: string; numberOfEmployees?: number }
  profile?: {
    personalInformation?: { firstName: string; lastName: string }
    photo?: { url: string } | null
    contactInformation?: { phone?: { number: string } }
    address?: { formatted: string }
    website?: string
  }
  completedProjects?: number
  reviewCount?: number
  reviews?: ComponentProps<typeof Reviews>['reviews']
  confirmed?: boolean
  pro?: boolean
  portfolio?: { name: string; images: PortfolioImage[] }[]
  rating?: number
}
