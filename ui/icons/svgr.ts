import type { Config }   from '@svgr/core'

import { mkdir }         from 'node:fs/promises'
import { readFile }      from 'node:fs/promises'
import { readdir }       from 'node:fs/promises'
import { writeFile }     from 'node:fs/promises'
import path              from 'node:path'
import { fileURLToPath } from 'node:url'

import { transform }     from '@svgr/core'
import pluginModule      from '@svgr/plugin-jsx'
import camelcase         from 'camelcase'

const icons = fileURLToPath(new URL('./icons/', import.meta.url))
const target = fileURLToPath(new URL('./src/', import.meta.url))
const defaultColors: Readonly<Record<string, string>> = {
  LogoIcon: '#FFFFFF',
  ArrowDownIcon: '#FFFFFF',
  ArrowRightIcon: '#000000',
  ArrowLeftIcon: '#000000',
  CheckIcon: '#000000',
  StarIcon: '#D8D8D8',
  ArrowForwardIcon: '#999999',
  ArrowBackwardIcon: '#999999',
  CloseIcon: '#FFFFFF',
  ForwardArrowLeftIcon: '#FFFFFF',
}

const templateFor = (themed: boolean): NonNullable<Config['template']> =>
  ({ componentName, jsx }, { tpl }) =>
    themed
      ? tpl`
    import React from 'react'
    import { useTheme } from '@emotion/react'
    import type { IconProps } from '../icons.interfaces.js'

    export const ${componentName} = (props: IconProps) => {
      const { color } = props
      const theme: { colors?: Readonly<Record<string, string>> } = useTheme()
      return ${jsx}
    }
  `
      : tpl`
    import React from 'react'
    import type { IconProps } from '../icons.interfaces.js'

    export const ${componentName} = (props: IconProps) => ${jsx}
  `

const generateIcon = async (file: string): Promise<string> => {
  const component = camelcase(path.basename(file, '.svg'), { pascalCase: true })
  const name = `${component.replace('50+', 'FiftyPlus')}Icon`
  const color = defaultColors[name]
  const source = await readFile(path.join(icons, file), 'utf8')
  const code = await transform(
    source
      .replace(/mask0/g, name)
      .replace(/<mask([^>]*) mask-type="alpha"([^>]*)>/g, '<mask$1$2 style="mask-type: alpha">'),
    {
      plugins: [typeof pluginModule === 'function' ? pluginModule : pluginModule.default],
      template: templateFor(Boolean(color)),
      icon: true,
      typescript: true,
      replaceAttrValues: color
        ? { [color]: `{(color && theme.colors?.[color]) || color || '${color}'}` }
        : {},
    },
    { componentName: name }
  )
  await writeFile(path.join(target, `${name}.tsx`), `${code}\n`)
  return `export * from './${name}.js'`
}

await mkdir(target, { recursive: true })
const files = (await readdir(icons)).filter((name) => name.endsWith('.svg')).sort()
const exports = await Promise.all(files.map(generateIcon))
await writeFile(path.join(target, 'index.ts'), `${exports.join('\n')}\n`)
