import type { paginate } from './model.js'

import React             from 'react'

import * as styles       from './styles.css.js'

export function Pagination({
  page,
  pages,
  range,
  label,
  href,
  pageLabel,
}: Pick<ReturnType<typeof paginate>, 'page' | 'pages'> & {
  range: string
  label: string
  href: (value: number) => string
  pageLabel: (value: number) => string
}) {
  return (
    <footer className={styles.footer}>
      <span>{range}</span>
      {pages.length > 1 && (
        <nav aria-label={label}>
          {pages.map((value, i) =>
            value === null ? (
              <span key={`gap-${pages[i - 1]}`} aria-hidden>
                …
              </span>
            ) : (
              <a
                key={value}
                href={href(value)}
                aria-current={value === page ? 'page' : undefined}
                aria-label={pageLabel(value)}
              >
                {value}
              </a>
            ))}
        </nav>
      )}
    </footer>
  )
}
