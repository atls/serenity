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
  specialisation?: { main?: Array<Category> | null; additional?: Array<Category> | null }
  description?: string | null
  interaction?: { name?: string | null; formOfWork?: string; numberOfEmployees?: string | null }
  profile?: {
    personalInformation?: { firstName: string; lastName: string }
    photo?: { url: string } | null
    contactInformation?: { phone?: { number: string | null } | null } | null
    address?: { formatted: string | null } | null
    website?: string | null
  }
  completedProjects?: number
  reviewCount?: number
  reviews?: ComponentProps<typeof Reviews>['reviews']
  confirmed?: boolean
  pro?: boolean
  portfolio?: Array<{ name: string; images: Array<PortfolioImage> }>
  rating?: number
}
