import { motion } from 'motion/react'
import { GlassCard } from '@/components/shared/GlassCard'
import { LoadingState } from '@/components/shared/LoadingState'
import { useApod } from '@/hooks/useApod'

export function ApodFeature() {
  const { data, loading, error, refetch } = useApod()

  if (loading && !data) {
    return (
      <GlassCard id="apod" className="overflow-hidden">
        <div className="aspect-[16/9] w-full bg-white/5 rounded-2xl mb-4 relative overflow-hidden">
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        <LoadingState lines={3} />
      </GlassCard>
    )
  }

  if (error && !data) {
    return (
      <GlassCard id="apod" className="flex flex-col items-start gap-3">
        <h3 className="font-display text-2xl">Couldn't load today's APOD.</h3>
        <p className="text-sm text-muted">{error}</p>
        <button
          type="button"
          onClick={refetch}
          className="text-sm text-blue hover:text-white transition-colors"
        >
          Try again →
        </button>
      </GlassCard>
    )
  }

  if (!data) return null

  const isVideo = data.media_type === 'video'
  const previewSrc = isVideo ? data.thumbnail_url ?? data.url : data.url

  return (
    <GlassCard
      id={`apod-${data.date}`}
      className="overflow-hidden p-0 grid md:grid-cols-2"
    >
      <div className="aspect-video md:aspect-auto md:min-h-[420px] relative overflow-hidden bg-bg-soft">
        {isVideo && !data.thumbnail_url ? (
          <iframe
            src={data.url}
            title={data.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        ) : (
          <motion.img
            src={previewSrc}
            alt={data.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ scale: 1 }}
            animate={{ scale: 1.04 }}
            transition={{
              duration: 28,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'linear',
            }}
          />
        )}
      </div>
      <div className="p-8 md:p-10 flex flex-col gap-4 justify-center">
        <span className="text-xs font-medium uppercase tracking-[0.25em] bg-erudition-gradient bg-clip-text text-transparent">
          NASA · {data.date}
        </span>
        <h2 className="font-display text-3xl md:text-4xl text-white leading-tight">
          {data.title}
        </h2>
        <p className="text-muted line-clamp-4">{data.explanation}</p>
        <div className="flex items-center justify-between gap-4 pt-2">
          <span className="text-xs text-muted">
            {data.copyright ? `© ${data.copyright.trim()}` : 'Public domain'}
          </span>
          {isVideo ? (
            <a
              href={data.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue hover:text-white transition-colors"
            >
              Watch on NASA →
            </a>
          ) : (
            <a
              href={data.hdurl ?? data.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue hover:text-white transition-colors"
            >
              View full size →
            </a>
          )}
        </div>
      </div>
    </GlassCard>
  )
}
