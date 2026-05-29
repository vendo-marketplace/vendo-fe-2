import { PostsClient } from "./components"

type Post = { id: number; title: string; body: string }

type Dict = {
  home: { title: string; subtitle: string }
}

interface Props {
  dict: Dict
}

async function getPosts(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3", {
    next: { revalidate: 60 },
  })
  return res.json()
}

export async function MainPageFeature({ dict }: Props) {
  const posts = await getPosts()

  return (
    <div className="container-app py-12 flex flex-col gap-10">

      <section className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-foreground">{dict.home.title}</h1>
        <p className="text-muted-fg">{dict.home.subtitle}</p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Серверний запит</h2>
        <ul className="flex flex-col gap-3">
          {posts.map((post) => (
            <li key={post.id} className="bg-card border border-border rounded-xl p-4 shadow-card">
              <p className="text-xs text-neutral-400 mb-1">#{post.id}</p>
              <h3 className="font-semibold text-sm text-foreground capitalize">{post.title}</h3>
              <p className="text-sm text-muted-fg mt-1 line-clamp-2">{post.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Клієнтський запит</h2>
        <PostsClient />
      </section>

    </div>
  )
}
