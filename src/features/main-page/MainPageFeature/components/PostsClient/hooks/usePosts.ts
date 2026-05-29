import { useQuery } from "@tanstack/react-query"

type Post = { id: number; title: string; body: string }

export function usePosts() {
  return useQuery<Post[]>({
    queryKey: ["posts-client"],
    queryFn: () =>
      fetch("https://jsonplaceholder.typicode.com/posts?_limit=3&_start=3").then((r) => r.json()),
  })
}
