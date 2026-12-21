import type { Context } from "@netlify/functions"
import { getStore } from "@netlify/blobs"

export default async (req: Request, context: Context) => {
  const store = getStore("profiles")
  // Example: list nearby (demo)
  const { blobs } = await store.list()
  return Response.json({ 
    message: "Kenya Mingle API", 
    profiles: blobs.length,
    geo: context.geo 
  })
}

export const config = {
  path: "/api/profiles"
}
