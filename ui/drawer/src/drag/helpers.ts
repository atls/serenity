export const isDirectionTop = (direction: string | undefined) => direction === 'top'

export const isDirectionBottom = (direction: string | undefined) => direction === 'bottom'

export const isDirectionLeft = (direction: string | undefined) => direction === 'left'

export const isDirectionRight = (direction: string | undefined) => direction === 'right'

export const isClientSide = () => typeof window !== 'undefined'
