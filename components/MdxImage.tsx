import Image from 'next/image'

type MdxImageProps = {
  src?: string
  alt?: string
  width?: number | string
  height?: number | string
  title?: string
}

export function MdxImage({ src, alt = '', width, height, title }: MdxImageProps) {
  if (!src) return null

  const numericWidth = width ? Number(width) : 1200
  const numericHeight = height ? Number(height) : 675

  return (
    <span className="mdx-image-wrap" title={title}>
      <Image
        src={src}
        alt={alt}
        width={numericWidth}
        height={numericHeight}
        className="mdx-image"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 720px"
        style={{ width: '100%', height: 'auto', maxWidth: '100%' }}
      />
    </span>
  )
}
