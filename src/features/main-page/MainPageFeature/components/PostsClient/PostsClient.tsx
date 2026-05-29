"use client"

import { usePosts } from "./hooks/usePosts"

export function PostsClient() {
  const { data, isLoading, isError } = usePosts()

  if (isLoading) return <p className="text-sm text-neutral-400">Загрузка...</p>
  if (isError) return <p className="text-sm text-red-500">Ошибка запроса</p>

  return (
    <ul className="flex flex-col gap-3">
      {data?.map((post) => (
        <li key={post.id} className="bg-card border border-border rounded-xl p-4 shadow-card">
          <p className="text-xs text-neutral-400 mb-1">#{post.id}</p>
          <h3 className="font-semibold text-sm text-foreground capitalize">{post.title}</h3>
          <p className="text-sm text-muted-fg mt-1 line-clamp-2">{post.body}</p>
        </li>
      ))}
    </ul>
  )
}
