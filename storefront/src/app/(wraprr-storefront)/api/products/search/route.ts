import { NextRequest } from "next/server"

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)

  const query = searchParams.get("q") || ""

  try {
    const requestOptions = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_MEILI_SEARCH_API_KEY}`,
        "Content-Type": "application/json",
      },
    }
    const searchResult = await fetch(
      `${process.env.NEXT_PUBLIC_MEILI_SEARCH_ENDPOINT}/indexes/products/search?q=${query}`,
      requestOptions
    )
    const data = await searchResult.json()
    return Response.json(data, { status: 200 })
  } catch (error) {
    console.error(error)
    return Response.json({ error: "Failed to fetch products" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const filter = body.filter || ""
  console.log(filter, "filter meilisearch")

  try {
    const raw = JSON.stringify({
      filter: filter,
      // hybrid: {
      //   semanticRatio: 0.4,
      //   embedder: "hf-inference",
      // },
    })

    const requestOptions = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_MEILI_SEARCH_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: raw,
    }
    const searchResult = await fetch(
      `${process.env.NEXT_PUBLIC_MEILI_SEARCH_ENDPOINT}/indexes/products/search`,
      requestOptions
    )
    const data = await searchResult.json()

    return Response.json(data, { status: 200 })
  } catch (error) {
    console.error(error)
    return Response.json({ error: "Failed to fetch products" }, { status: 500 })
  }
}
