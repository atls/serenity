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
  specialisation?: { main?: Array<Category>; additional?: Array<Category> }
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
  portfolio?: Array<{ name: string; images: Array<PortfolioImage> }>
  rating?: number
}
