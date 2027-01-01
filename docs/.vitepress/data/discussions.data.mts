import { defineLoader } from 'vitepress'

export interface Post {
  title: string
  url: string
  author: string
  category: string
  createdAt: string
  comments: number
}

declare const data: Post[]
export { data }

interface Discussion {
  title: string
  url: string
  createdAt: string
  author: { login: string } | null
  category: { name: string }
  comments: { totalCount: number }
}

const query = `query {
  repository(owner: "HHU-ACM", name: "community") {
    discussions(first: 10, orderBy: { field: CREATED_AT, direction: DESC }) {
      nodes {
        title
        url
        createdAt
        author { login }
        category { name }
        comments { totalCount }
      }
    }
  }
}`

export default defineLoader({
  async load(): Promise<Post[]> {
    const token = process.env.GITHUB_TOKEN
    if (!token) return []

    try {
      const res = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          'User-Agent': 'HHU-ACM-community'
        },
        body: JSON.stringify({ query }),
        signal: AbortSignal.timeout(15000)
      })

      if (!res.ok) {
        console.warn(`[discussions] GitHub API returned HTTP ${res.status}; using an empty list.`)
        return []
      }

      const json = await res.json()
      if (json.errors?.length) {
        const messages = json.errors.map((e: { message?: string }) => e.message ?? 'Unknown error').join('; ')
        console.warn(`[discussions] GitHub GraphQL error: ${messages}; using an empty list.`)
        return []
      }

      const nodes: Discussion[] | undefined = json.data?.repository?.discussions?.nodes
      if (!Array.isArray(nodes)) {
        console.warn('[discussions] GitHub API returned no discussion list; using an empty list.')
        return []
      }

      return nodes.map((d) => ({
        title: d.title,
        url: d.url,
        author: d.author?.login ?? 'ghost',
        category: d.category.name,
        createdAt: d.createdAt,
        comments: d.comments.totalCount
      }))
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      console.warn(`[discussions] Failed to load discussions: ${message.split(token).join('[redacted]')}; using an empty list.`)
      return []
    }
  }
})
