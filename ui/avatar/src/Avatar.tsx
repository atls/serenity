import type { theme as serenityTheme } from '@ui/theme'

import styled                          from '@emotion/styled'
import { layout }                      from 'styled-system'

interface AvatarProps {
  color?: string
  width?: Array<number> | Array<string> | number | string
  height?: Array<number> | Array<string> | number | string
  src?: string
}

const StyledAvatar = styled.div<AvatarProps>(
  ({ theme: providedTheme, color, src }) => ({
    background: src
      ? `url(${src})`
      : ((providedTheme as typeof serenityTheme).colors as Record<string, string> | undefined)?.[
          color ?? 'alto'
        ],
    borderRadius: '50%',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
  }),
  layout
)

const Avatar = ({ color = 'alto', height = 40, src, width = 40, ...props }: AvatarProps) => (
  <StyledAvatar {...props} color={color} width={width} height={height} src={src} />
)

export { Avatar }
