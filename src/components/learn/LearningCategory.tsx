import type { Post } from '@/lib/content'
import { PostCard } from '@/components/discover/PostCard'

export interface LearningCategoryProps {
  title: string
  description: string
  posts: Post[]
}

export function LearningCategory({
  title,
  description,
  posts,
}: LearningCategoryProps) {
  return (
    <section className="flex flex-col gap-6">
      <header className="flex flex-col gap-2 max-w-2xl">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-display text-3xl md:text-4xl text-white">
            {title}
          </h2>
          <span className="text-xs uppercase tracking-[0.2em] px-2 py-1 rounded-full border border-purple/30 bg-purple/10 text-purple">
            Interactive available soon
          </span>
        </div>
        <p className="text-muted">{description}</p>
      </header>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  )
}
