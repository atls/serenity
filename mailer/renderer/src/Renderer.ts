import { Injectable } from '@nestjs/common'
import { convert }    from 'html-to-text'
import qs             from 'qs'

interface RenderResult {
  html: string
  text: string
  subject: string
}

@Injectable()
export class Renderer {
  constructor(private url: string) {}

  async render(template: string, payload = {}): Promise<RenderResult> {
    const templateUrl = new URL(`/_render/${template}`, this.url)
    templateUrl.search = qs.stringify(payload)

    const response = await fetch(templateUrl)

    const html = await response.text()

    const subject = /<title>(.*?)<\/title>/i.exec(html)?.[1] ?? ''
    const text = convert(html)

    return {
      subject,
      html,
      text,
    }
  }
}
