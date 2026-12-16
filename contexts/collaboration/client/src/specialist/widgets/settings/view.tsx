'use client'

import type { CabinetSpecialistQuery } from '@serenity/api/serenity/public'

import { useState }                    from 'react'
import React                           from 'react'

import { Input }                       from '@serenity/ui/input'

import * as styles                     from './styles.css.js'

type Services = CabinetSpecialistQuery['categoryGroups']['rows']
type Selection = 'additionalSpecialisation' | 'mainSpecialisation'

function ServicesField({
  groups,
  name,
  selected,
  excluded,
  change,
}: {
  groups: Services
  name: Selection
  selected: Array<string>
  excluded: Array<string>
  change: (ids: Array<string>) => void
}) {
  const title = name === 'mainSpecialisation' ? 'Основные' : 'Смежные'
  const available = groups.flatMap((group) => group.children)
  return (
    <div className={styles.field}>
      <label htmlFor={name}>{title}</label>
      <select
        id={name}
        value=''
        onChange={(event) => {
          if (event.target.value) change([...selected, event.target.value])
        }}
      >
        <option value=''>Выберите</option>
        {groups
          .filter((group) => group.children.length)
          .map((group) => (
            <optgroup key={group.id} label={group.name}>
              {group.children.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                  disabled={selected.includes(item.id) || excluded.includes(item.id)}
                >
                  {item.name}
                </option>
              ))}
            </optgroup>
          ))}
      </select>
      {selected.length > 0 && (
        <div className={styles.services}>
          {selected.map((id) => {
            const label = available.find((item) => item.id === id)?.name ?? 'Недоступная услуга'
            return (
              <span key={id}>
                <input type='hidden' name={name} value={id} />
                <button
                  type='button'
                  aria-label={`Убрать: ${label}`}
                  onClick={() => {
                    change(selected.filter((item) => item !== id))
                  }}
                >
                  {label} <span aria-hidden>×</span>
                </button>
              </span>
            )
          })}
        </div>
      )}
    </div>
  )
}

export function SpecialistSettings({ data }: { data: CabinetSpecialistQuery }) {
  const profile = data.me?.member
  const work = profile?.interaction
  const [formOfWork, setFormOfWork] = useState(
    work?.formOfWork === 'company' ? 'company' : 'person'
  )
  const [main, setMain] = useState(
    () => profile?.specialisation?.main?.map((item) => item.id) ?? []
  )
  const [additional, setAdditional] = useState(
    () => profile?.specialisation?.additional?.map((item) => item.id) ?? []
  )
  const groups = data.categoryGroups.rows

  return (
    <>
      <section className={styles.card}>
        <h2>Специализации</h2>
        <div className={styles.field}>
          <span id='label-work'>Форма работы с заказчиками</span>
          <select
            aria-labelledby='label-work'
            id='formOfWork'
            name='formOfWork'
            value={formOfWork}
            onChange={(event) => {
              setFormOfWork(event.target.value)
            }}
          >
            <option value='person'>Частное лицо</option>
            <option value='company'>Компания</option>
          </select>
        </div>
        <div className={styles.company} hidden={formOfWork !== 'company'}>
          <div className={styles.field}>
            <span id='label-companyName'>Название компании</span>
            <Input
              aria-labelledby='label-companyName'
              required={formOfWork === 'company'}
              disabled={formOfWork !== 'company'}
              name='companyName'
              id='companyName'
              placeholder='Введите'
              defaultValue={work?.name ?? ''}
            />
          </div>
          <div className={styles.field}>
            <span id='label-numberOfEmployees'>Размер команды</span>
            <Input
              aria-labelledby='label-numberOfEmployees'
              required={formOfWork === 'company'}
              disabled={formOfWork !== 'company'}
              name='numberOfEmployees'
              id='numberOfEmployees'
              placeholder='Введите'
              defaultValue={work?.numberOfEmployees ?? ''}
            />
          </div>
        </div>
        <ServicesField
          groups={groups}
          name='mainSpecialisation'
          selected={main}
          excluded={additional}
          change={setMain}
        />
        <ServicesField
          groups={groups}
          name='additionalSpecialisation'
          selected={additional}
          excluded={main}
          change={setAdditional}
        />
        <p>
          {groups.some((group) => group.children.length)
            ? 'Вы можете указать одну или несколько категорий работ, в которых вы специализируетесь. Это поможет клиентам найти вас в каталоге.'
            : 'В каталоге пока нет услуг.'}
        </p>
      </section>
      <section className={styles.card}>
        <h2 id='label-description'>Краткая информация</h2>
        <textarea
          aria-labelledby='label-description'
          id='specialist-description'
          name='description'
          rows={4}
          defaultValue={profile?.description ?? ''}
          placeholder='Расскажите своим потенциальным клиентам о себе'
        />
      </section>
    </>
  )
}
