import { getAllPosts } from '@/lib/content'
import { PostCard } from './PostCard'

export function PostGrid() {
  const posts = getAllPosts()
  return (
    <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </div>
  )
}
