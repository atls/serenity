export interface Category {
  id: string
  name: string
  children?: Array<Category>
}

export interface CatalogViewProps {
  data: Array<Category>
  visible: boolean
  linksPath: string
}
