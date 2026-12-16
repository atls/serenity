import type { MessageDescriptor } from 'react-intl'

import type { Answers }           from '../../model/worksheet.js'

import { useIntl }                from 'react-intl'
import React                      from 'react'

import { Input }                  from '@serenity/ui/input'

import * as styles                from './styles.css.js'
import { isWorksheet }            from '../../../../widgets/worksheet/index.js'
import { forms }                  from '../../../../widgets/worksheet/index.js'

const materials = {
  houseType: [
    ['brick', 'Кирпичный'],
    ['foamBlocks', 'Из пеноблоков'],
  ],
  foundationType: [
    ['pile', 'Свайный'],
    ['slab', 'Плитный'],
  ],
  roofingType: [
    ['metalTile', 'Металлочерепица'],
    ['ceramic', 'Керамическая'],
  ],
} as const

function scalar(value: unknown) {
  return typeof value === 'string' || typeof value === 'number' ? String(value) : ''
}

interface Props {
  answers: Answers
  change: (next: Answers) => void
}

export function Questions({ answers, change }: Props) {
  const intl = useIntl()
  const message = (label: MessageDescriptor) => intl.formatMessage(label)
  const group = (key: string) => {
    const value = answers[key]
    return typeof value === 'object' ? value : {}
  }
  const update = (key: string, value: Answers[string]) => {
    change({ ...answers, [key]: value })
  }
  const check = (
    source: Record<string, MessageDescriptor>,
    key: string,
    options: ReadonlyArray<string>
  ) => (
    <fieldset key={key} className={styles.question}>
      <legend>{message(source[key])}</legend>
      <div className={styles.options}>
        {options.map((option) => (
          <label key={option} className={styles.option} htmlFor={`draft-${key}-${option}`}>
            <input
              id={`draft-${key}-${option}`}
              type='checkbox'
              checked={group(key)[option] === true}
              onChange={(event) => {
                update(key, { ...group(key), [option]: event.target.checked })
              }}
            />
            {message(source[option])}
          </label>
        ))}
      </div>
    </fieldset>
  )
  const area = (key: string, label: MessageDescriptor) => (
    <label className={styles.label} htmlFor={`draft-${key}`}>
      {intl.formatMessage(label)}
      <Input
        id={`draft-${key}`}
        name={key}
        type='number'
        inputMode='decimal'
        min='0'
        step='any'
        placeholder='м²'
        value={scalar(answers[key])}
        onChange={(event) => {
          update(key, event.currentTarget.value)
        }}
      />
    </label>
  )
  const { type: category } = answers
  if (!isWorksheet(category)) return null
  const form = forms[category]
  const ceilings = forms.ceilings.messages
  const house = forms['home-building'].messages
  return (
    <>
      {category === 'floors' && area('floorArea', forms.floors.messages.floorArea)}
      {category === 'wallpapering' && area('surfaceArea', forms.wallpapering.messages.surfaceArea)}
      {category === 'ceilings' && (
        <>
          <label className={styles.label} htmlFor='draft-ceilingType'>
            {intl.formatMessage(ceilings.ceilingType)}
            <select
              id='draft-ceilingType'
              value={scalar(group('ceilingType').type)}
              onChange={(event) => {
                update(
                  'ceilingType',
                  event.target.value ? { group: 'stretch', type: event.target.value } : {}
                )
              }}
            >
              <option value=''>{intl.formatMessage(ceilings.ceilingTypePlaceholder)}</option>
              <optgroup label={intl.formatMessage(ceilings.stretch)}>
                {(['stretchFabric', 'stretchCoatingPVC'] as const).map((type) => (
                  <option key={type} value={type}>
                    {intl.formatMessage(ceilings[type])}
                  </option>
                ))}
              </optgroup>
            </select>
          </label>
          <div className={styles.fields}>
            {(['length', 'width'] as const).map((key) => (
              <label key={key} className={styles.label} htmlFor={`draft-${key}`}>
                {intl.formatMessage(ceilings[key])}
                <Input
                  id={`draft-${key}`}
                  placeholder='м'
                  type='number'
                  min='0'
                  step='any'
                  value={scalar(group('size')[key])}
                  onChange={(event) => {
                    update('size', { ...group('size'), [key]: event.target.value })
                  }}
                />
              </label>
            ))}
          </div>
        </>
      )}
      {category === 'home-building' && (
        <>
          {(['houseType', 'foundationType', 'roofingType'] as const).map((key) => (
            <label key={key} className={styles.label} htmlFor={`draft-${key}`}>
              {intl.formatMessage(house[key])}
              <select
                id={`draft-${key}`}
                value={scalar(group(key).id)}
                onChange={(event) => {
                  const choice = materials[key].find(([id]) => id === event.target.value)
                  update(key, choice ? { id: choice[0], name: choice[1] } : {})
                }}
              >
                <option value=''>{intl.formatMessage(house.houseTypePlaceholder)}</option>
                {materials[key].map(([id, name]) => (
                  <option key={id} value={id}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <div className={styles.fields}>
            {area('houseArea', house.houseArea)}
            <label className={styles.label} htmlFor='draft-floorsNumber'>
              {intl.formatMessage(house.floorsNumber)}
              <Input
                id='draft-floorsNumber'
                type='number'
                min='1'
                step='1'
                name='floorsNumber'
                placeholder={intl.formatMessage(house.houseAreaPlaceholder)}
                value={scalar(answers.floorsNumber)}
                onChange={(event) => {
                  const next = { ...answers }
                  if (event.target.value) next.floorsNumber = event.target.valueAsNumber
                  else delete next.floorsNumber
                  change(next)
                }}
              />
            </label>
          </div>
        </>
      )}
      {form.fields.map(([key, ...options]) =>
        options.length ? check(form.messages, key, options) : null)}
    </>
  )
}
