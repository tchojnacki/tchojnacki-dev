import { formatDate } from "~/lib/format"

export interface PostEntryData {
  id: string
  title: string
  date: Date
  abstract: string
  readingTime: number
  tags: string[]
}

interface PostEntryProps {
  post: PostEntryData
  heading: number
}

export default function PostEntry({ post, heading }: PostEntryProps) {
  const H = `h${heading}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6"

  return (
    <article
      itemScope
      itemType="https://schema.org/BlogPosting"
      className="relative grid gap-2 rounded-lg px-4 py-5 hover:bg-subtle sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8"
    >
      <time
        itemProp="dateCreated dateModified datePublished"
        dateTime={post.date.toISOString()}
        className="text-sm text-fg-subtle tabular-nums sm:pt-1"
      >
        {formatDate(post.date)}
      </time>
      <div>
        <H itemProp="name headline" className="text-lg font-semibold tracking-tight text-fg">
          <a itemProp="url" href={`/blog/${post.id}`} className="after:absolute after:inset-0">
            {post.title}
          </a>
        </H>
        <p
          itemProp="abstract description"
          className="mt-2 line-clamp-3 max-w-prose text-fg-muted sm:line-clamp-2"
        >
          {post.abstract}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <span itemProp="timeRequired" className="text-fg-subtle tabular-nums">
            {post.readingTime} min read
          </span>
          <ul itemProp="keywords" className="flex flex-wrap gap-x-3 gap-y-1">
            {post.tags.map(tag => (
              <li key={tag} className="font-medium text-accent-2-text">
                #{tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
