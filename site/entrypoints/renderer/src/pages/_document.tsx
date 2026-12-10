import { extractCritical } from '@emotion/server'
import Document, { Head, Html, Main, NextScript } from 'next/document'
import type { DocumentContext } from 'next/document'
import React from 'react'

export default class SerenityDocument extends Document {
  static async getInitialProps(context: DocumentContext) {
    const props = await Document.getInitialProps(context)
    const { css, ids } = extractCritical(props.html)
    return {
      ...props,
      styles: [...React.Children.toArray(props.styles),
        <style key='emotion' data-emotion-css={ids.join(' ')} dangerouslySetInnerHTML={{ __html: css }} />],
    }
  }

  render() {
    return <Html lang={this.props.locale ?? 'ru'}><Head /><body><Main /><NextScript /></body></Html>
  }
}
