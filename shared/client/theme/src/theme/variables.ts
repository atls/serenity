import { createGlobalThemeContract } from '@vanilla-extract/css'

import { ice }                       from './config.js'

export const color = createGlobalThemeContract(ice, (_, path) => `serenity-color-${path.join('-')}`)
