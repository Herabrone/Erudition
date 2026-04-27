import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { GlassCard } from '@/components/shared/GlassCard'
import { LoadingState } from '@/components/shared/LoadingState'
import { useApod } from '@/hooks/useApod'

export function ApodCard() {
  const { data, loading, error, refetch } = useApod()

  if (loading && !data) {
    return (
      <GlassCard className="overflow-hidden">
        <div className="aspect-video w-full bg-white/5 rounded-2xl mb-4 relative overflow-hidden">
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        <LoadingState lines={3} />
      </GlassCard>
    )
  }

  if (error && !data) {
    return (
      <GlassCard className="flex flex-col items-start gap-3">
        <h3 className="font-display text-xl">Couldn't load today's discovery.</h3>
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

  return (
    <GlassCard className="overflow-hidden p-0">
      <div className="aspect-video w-full overflow-hidden relative bg-bg-soft">
        {isVideo ? (
          <iframe
            src={data.url}
            title={data.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        ) : (
          <motion.img
            src={data.url}
            alt={data.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ scale: 1 }}
            animate={{ scale: 1.06 }}
            transition={{
              duration: 24,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'linear',
            }}
          />
        )}
      </div>
      <div className="p-6 flex flex-col gap-3">
        <h3 className="font-display text-2xl md:text-3xl text-white leading-tight">
          {data.title}
        </h3>
        <p className="text-muted text-sm line-clamp-2">{data.explanation}</p>
        <div className="flex items-center justify-between gap-4 pt-2">
          <span className="text-xs text-muted">
            {data.copyright ? `© ${data.copyright.trim()}` : 'NASA APOD'}
          </span>
          <Link
            to={`/discover#apod-${data.date}`}
            className="text-sm text-blue hover:text-white transition-colors"
          >
            Read more →
          </Link>
        </div>
      </div>
    </GlassCard>
  )
}
