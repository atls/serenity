export type Size = 'large' | 'medium' | 'normal'

export type Attachment = 'both' | 'left' | 'right'

export type Position = 'after' | 'before'

export interface PrefixProps {
  size?: Size
}

export interface SuffixProps {
  size?: Size
}

export interface AddonProps {
  position?: Position
  size?: Size
}
