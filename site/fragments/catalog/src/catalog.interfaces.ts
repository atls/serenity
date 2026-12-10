export interface Category {
  id: string
  name: string
  children?: Category[]
}

export interface CatalogViewProps {
  data: Category[]
  visible: boolean
  linksPath: string
}
