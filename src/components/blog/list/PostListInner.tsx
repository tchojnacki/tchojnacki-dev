import { cn } from "~/lib/cn"

import PostEntry, { type PostEntryData } from "./PostEntry"

interface PostListInnerProps {
  posts: PostEntryData[]
  heading: number
  className?: string | undefined
}

export default function PostListInner({ posts, heading, className }: PostListInnerProps) {
  return (
    <ul className={cn("-mx-4 flex flex-col gap-1", className)}>
      {posts.map(post => (
        <li key={post.id}>
          <PostEntry heading={heading} post={post} />
        </li>
      ))}
    </ul>
  )
}
