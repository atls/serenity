import type { DocumentContext } from 'next/document'

import { extractCritical }      from '@emotion/server'
import { Head }                 from 'next/document'
import { Html }                 from 'next/document'
import { Main }                 from 'next/document'
import { NextScript }           from 'next/document'
import Document                 from 'next/document'
import React                    from 'react'

export default class SerenityDocument extends Document {
  static async getInitialProps(context: DocumentContext) {
    const props = await Document.getInitialProps(context)
    const { css, ids } = extractCritical(props.html)
    return {
      ...props,
      styles: [
        ...React.Children.toArray(props.styles),
        <style
          key='emotion'
          data-emotion-css={ids.join(' ')}
          dangerouslySetInnerHTML={{ __html: css }}
        />,
      ],
    }
  }

  render() {
    return (
      <Html lang={this.props.locale ?? 'ru'}>
        <Head />
        <body data-serenity-surface=''>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}
