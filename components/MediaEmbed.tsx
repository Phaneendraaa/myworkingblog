import {
  getYouTubeId,
  isEmbeddableMediaUrl,
  isInstagramUrl,
  isTwitterStatusUrl,
} from '@/lib/embeds'
import { InstagramEmbed } from '@/components/InstagramEmbed'
import { TweetEmbed } from '@/components/TweetEmbed'
import { YouTubeEmbed } from '@/components/YouTubeEmbed'

export function MediaEmbed({ url }: { url: string }) {
  const trimmed = url.trim()
  if (!isEmbeddableMediaUrl(trimmed)) return null

  const youtubeId = getYouTubeId(trimmed)
  if (youtubeId) return <YouTubeEmbed videoId={youtubeId} />
  if (isTwitterStatusUrl(trimmed)) return <TweetEmbed url={trimmed} />
  if (isInstagramUrl(trimmed)) return <InstagramEmbed url={trimmed} />

  return null
}
