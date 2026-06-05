import { compile, run } from '@mdx-js/mdx'
import * as runtime from 'react/jsx-runtime'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { useMDXComponents } from '@/mdx-components'
import { remarkEmbedMedia } from './remark-embed-media'

export async function compileMDX(source: string) {
  const compiled = await compile(source, {
    outputFormat: 'function-body',
    remarkPlugins: [remarkGfm, remarkEmbedMedia],
    rehypePlugins: [rehypeRaw],
    development: process.env.NODE_ENV === 'development',
  })

  const { default: MDXContent } = await run(String(compiled), {
    ...runtime,
    useMDXComponents,
  })

  return MDXContent
}
