import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { transform } from '@svgr/core'
import type { Config } from '@svgr/core'
import pluginModule from '@svgr/plugin-jsx'
import camelcase from 'camelcase'

const icons = path.join(import.meta.dirname, 'icons')
const target = path.join(import.meta.dirname, 'src')
const defaultColors: Readonly<Record<string, string>> = {
  LogoIcon: '#FFFFFF',
  ArrowDownIcon: '#FFFFFF',
  ArrowRightIcon: '#000000',
  ArrowLeftIcon: '#000000',
  CheckIcon: '#000000',
  StarIcon: '#D8D8D8',
  ChatIcon: '#FFFFFF',
  ArrowForwardIcon: '#999999',
  ArrowBackwardIcon: '#999999',
  CloseIcon: '#FFFFFF',
  ForwardArrowLeftIcon: '#FFFFFF',
}

const templateFor = (themed: boolean): NonNullable<Config['template']> =>
  ({ componentName, jsx }, { tpl }) => themed ? tpl`
    import React from 'react'
    import { useTheme } from '@emotion/react'
    import type { IconProps } from '../icons.interfaces.js'

    export const ${componentName} = (props: IconProps) => {
      const theme: { colors?: Readonly<Record<string, string>> } = useTheme()
      return ${jsx}
    }
  ` : tpl`
    import React from 'react'
    import type { IconProps } from '../icons.interfaces.js'

    export const ${componentName} = (props: IconProps) => ${jsx}
  `

await mkdir(target, { recursive: true })
const exports = []
for (const file of (await readdir(icons)).filter((name) => name.endsWith('.svg')).sort()) {
  const name = camelcase(path.basename(file, '.svg'), { pascalCase: true }).replace('50+', 'FiftyPlus') + 'Icon'
  const color = defaultColors[name]
  const source = await readFile(path.join(icons, file), 'utf8')
  const code = await transform(source.replace(/mask0/g, name), {
    plugins: [typeof pluginModule === 'function' ? pluginModule : pluginModule.default],
    template: templateFor(Boolean(color)),
    icon: true,
    typescript: true,
    replaceAttrValues: color ? { [color]: `{(props.color && theme.colors?.[props.color]) || props.color || '${color}'}` } : {},
  }, { componentName: name })
  await writeFile(path.join(target, name + '.tsx'), code + '\n')
  exports.push(`export * from './${name}.js'`)
}
await writeFile(path.join(target, 'index.ts'), exports.join('\n') + '\n')
