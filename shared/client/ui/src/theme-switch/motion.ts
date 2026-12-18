import { motion } from '@serenity/theme/tokens'
export const { duration } = motion.orbit
export const step = motion.orbit.switchAt / duration
export const reveal = 0.58
export const clamp = (n: number) => Math.max(0, Math.min(n, 1))
export function smooth(n: number) {
  const v = clamp(n)
  return v * v * (3 - 2 * v)
}
export function progress(p: number) {
  return {
    head: smooth((p - 0.055) / 0.49),
    tail: smooth((p - 0.194) / 0.443),
    flash: smooth((p - 0.28) / 0.18) * (1 - smooth((p - 0.57) / 0.15)),
    radius: smooth((p - reveal) / (1 - reveal)),
  }
}
