import fm from 'front-matter'

export type PostCategory = 'Start Here' | 'Deep Space' | 'Physics of Space'
export type PostDifficulty = 'Beginner' | 'Intermediate' | 'Advanced'

export interface PostFrontmatter {
  title: string
  slug: string
  category: PostCategory
  difficulty: PostDifficulty
  date: string
  readTime: number
  summary: string
  coverImage: string
  tags: string[]
}

export interface Post extends PostFrontmatter {
  content: string
}

const modules = import.meta.glob('/src/content/posts/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

const allPosts: Post[] = Object.values(modules)
  .map((raw) => {
    const parsed = fm<PostFrontmatter>(raw)
    return {
      ...parsed.attributes,
      content: parsed.body,
    }
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1))

export function getAllPosts(): Post[] {
  return allPosts
}

export function getPostBySlug(slug: string): Post | undefined {
  return allPosts.find((p) => p.slug === slug)
}

export function getPostsByCategory(category: PostCategory): Post[] {
  return allPosts.filter((p) => p.category === category)
}

export function getNextPost(currentSlug: string): Post | undefined {
  const idx = allPosts.findIndex((p) => p.slug === currentSlug)
  if (idx < 0) return undefined
  return allPosts[(idx + 1) % allPosts.length]
}
