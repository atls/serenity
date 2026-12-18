import { keyframes } from '@vanilla-extract/css'
export const sweep = keyframes({
  from: { transform: 'translateX(-100%)' },
  to: { transform: 'translateX(100%)' },
})
export const scatter = keyframes({
  from: { opacity: 1, transform: 'rotate(var(--angle)) translateX(0)' },
  to: { opacity: 0, transform: 'rotate(var(--angle)) translateX(var(--travel))' },
})
export const impact = keyframes({
  from: { opacity: 1, transform: 'scale(.55)' },
  to: { opacity: 0, transform: 'scale(1.7)' },
})
