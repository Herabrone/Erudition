import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Clock } from 'lucide-react'
import type { Post } from '@/lib/content'
import { GlassCard } from '@/components/shared/GlassCard'

export interface PostCardProps {
  post: Post
}

const difficultyColor: Record<string, string> = {
  Beginner: 'text-blue border-blue/30 bg-blue/10',
  Intermediate: 'text-purple border-purple/40 bg-purple/10',
  Advanced: 'text-magenta border-magenta/40 bg-magenta/10',
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Link
      to={`/discover/${post.slug}`}
      className="block group break-inside-avoid mb-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue rounded-2xl"
    >
      <motion.div whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 250, damping: 22 }}>
        <GlassCard className="overflow-hidden p-0 transition-shadow group-hover:ring-1 group-hover:ring-blue/40 group-hover:shadow-glow-blue">
          <div className="aspect-[16/10] w-full overflow-hidden relative bg-gradient-to-br from-purple/30 via-blue/15 to-magenta/20">
            <motion.img
              src={post.coverImage}
              alt=""
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
              onError={(e) => {
                ;(e.currentTarget as HTMLImageElement).style.display = 'none'
              }}
            />
          </div>
          <div className="p-6 flex flex-col gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.2em] bg-erudition-gradient bg-clip-text text-transparent">
              {post.category}
            </span>
            <h3 className="font-display text-xl md:text-2xl text-white leading-tight line-clamp-2">
              {post.title}
            </h3>
            <p className="text-sm text-muted line-clamp-1">{post.summary}</p>
            <div className="flex items-center gap-3 pt-1 text-xs text-muted">
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3 h-3" /> {post.readTime} min
              </span>
              <span
                className={`px-2 py-0.5 rounded-full border ${
                  difficultyColor[post.difficulty] ?? ''
                }`}
              >
                {post.difficulty}
              </span>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </Link>
  )
}
