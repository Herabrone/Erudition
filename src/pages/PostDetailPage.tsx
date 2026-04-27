import { useEffect } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'motion/react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Clock, ArrowLeft } from 'lucide-react'
import { getPostBySlug, getNextPost } from '@/lib/content'
import { GlassCard } from '@/components/shared/GlassCard'
import { useLenis } from '@/app/providers/LenisProvider'

export function PostDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>()
  const post = getPostBySlug(slug)
  const next = getNextPost(slug)
  const lenis = useLenis()

  // Reading progress bar
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  })

  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [slug, lenis])

  if (!post) {
    return <Navigate to="/discover" replace />
  }

  const dateLabel = new Date(post.date).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <article className="relative">
      {/* Reading progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-40 bg-erudition-gradient"
        style={{ scaleX: progress }}
      />

      {/* Cover hero */}
      <header className="relative h-[60vh] min-h-[420px] w-full overflow-hidden">
        <motion.img
          src={post.coverImage}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ scale: 1 }}
          animate={{ scale: 1.08 }}
          transition={{ duration: 18, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
          onError={(e) => {
            ;(e.currentTarget as HTMLImageElement).style.display = 'none'
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,6,10,0.4) 0%, rgba(5,6,10,0.7) 50%, rgba(5,6,10,1) 100%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-12">
          <div className="mx-auto max-w-3xl flex flex-col gap-4">
            <Link
              to="/discover"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-white transition-colors w-fit"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Discover
            </Link>
            <span className="text-xs font-medium uppercase tracking-[0.25em] bg-erudition-gradient bg-clip-text text-transparent">
              {post.category}
            </span>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-white leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
              <span>{dateLabel}</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {post.readTime} min read
              </span>
              <span className="px-2 py-0.5 rounded-full border border-white/15 bg-white/5">
                {post.difficulty}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="px-6 py-16">
        <div className="mx-auto max-w-2xl prose-erudition">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h2: ({ children }) => (
                <h2 className="font-display text-3xl text-white mt-12 mb-4">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="font-display text-2xl text-white mt-8 mb-3">
                  {children}
                </h3>
              ),
              p: ({ children }) => (
                <p className="text-base md:text-lg text-white/85 leading-[1.8] mb-5 first:first-letter:font-display first:first-letter:text-7xl first:first-letter:leading-[0.85] first:first-letter:float-left first:first-letter:mr-3 first:first-letter:mt-1 first:first-letter:bg-erudition-gradient first:first-letter:bg-clip-text first:first-letter:text-transparent">
                  {children}
                </p>
              ),
              a: ({ href, children }) => (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue underline underline-offset-4 hover:text-white transition-colors"
                >
                  {children}
                </a>
              ),
              blockquote: ({ children }) => (
                <GlassCard className="my-6 border-l-2 border-blue/60 bg-white/[0.03]">
                  <div className="text-white/90 italic">{children}</div>
                </GlassCard>
              ),
              ul: ({ children }) => (
                <ul className="list-disc pl-6 mb-5 space-y-2 text-white/85">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal pl-6 mb-5 space-y-2 text-white/85">
                  {children}
                </ol>
              ),
              code: ({ children }) => (
                <code className="px-1.5 py-0.5 rounded bg-white/10 text-magenta text-sm">
                  {children}
                </code>
              ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>
      </div>

      {/* Next article */}
      {next && (
        <div className="px-6 pb-32">
          <div className="mx-auto max-w-2xl">
            <Link
              to={`/discover/${next.slug}`}
              className="block group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue rounded-2xl"
            >
              <GlassCard className="flex flex-col gap-2 transition-shadow group-hover:ring-1 group-hover:ring-blue/40 group-hover:shadow-glow-blue">
                <span className="text-xs uppercase tracking-[0.25em] text-muted">
                  Next article
                </span>
                <h3 className="font-display text-2xl text-white">{next.title}</h3>
                <p className="text-sm text-muted">{next.summary}</p>
                <span className="text-sm text-blue mt-2 group-hover:text-white transition-colors">
                  Continue →
                </span>
              </GlassCard>
            </Link>
          </div>
        </div>
      )}
    </article>
  )
}

export default PostDetailPage
