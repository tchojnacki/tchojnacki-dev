import { formatLongDate } from "~/lib/format"

interface PostHeaderProps {
  title: string
  author: string
  date: Date
  readingTime: number
  tags: { tag: string; href: string }[]
}

export default function PostHeader({ title, author, date, readingTime, tags }: PostHeaderProps) {
  return (
    <header className="mx-auto box-content max-w-176 px-6 pt-14 pb-10 sm:pt-16">
      <h1 itemProp="name headline" className="text-4xl font-semibold tracking-tight text-fg">
        {title}
      </h1>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-fg-muted">
        <span
          itemProp="author accountablePerson copyrightHolder editor"
          itemScope
          itemType="https://schema.org/Person"
        >
          <span itemProp="name" className="font-medium text-fg">
            {author}
          </span>
        </span>
        <time
          itemProp="dateCreated dateModified datePublished"
          dateTime={date.toISOString()}
          className="tabular-nums"
        >
          {formatLongDate(date)}
        </time>
        <span itemProp="timeRequired" className="tabular-nums">
          {readingTime} min read
        </span>
      </div>
      <ul itemProp="keywords" className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        {tags.map(({ tag, href }) => (
          <li key={href}>
            <a href={href} className="font-medium text-accent-2-text hover:underline">
              #{tag}
            </a>
          </li>
        ))}
      </ul>
    </header>
  )
}
