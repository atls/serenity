export type ButtonSizes = 'huge' | 'large' | 'normal' | 'small'
export type ButtonColors = 'chicago' | 'chicagolite' | 'stormdust' | 'white' | 'whiteBlack'

export interface StyledButtonProps {
  borderRadius?: number | string
  color?: ButtonColors
  size?: ButtonSizes
  equal?: boolean
  fill?: boolean
  justifyContent?: string
}
