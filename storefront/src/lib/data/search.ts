export const searchProducts = async ({ q }: { q: string }) => {
  const result = await fetch(`/api/products/search?q=${q}`, {
    cache: "no-cache",
  })
  return await result.json()
}

export const searchProductsWithAi = async ({ filter }: { filter: any }) => {
  console.log(filter, "hello")

  const result = await fetch(`/api/products/search`, {
    method: "POST",
    body: JSON.stringify({
      filter,
    }),
    cache: "no-cache",
  })

  return await result.json()
}

export const searchProductsWithFilter = async ({
  filter,
}: {
  filter: string[]
}) => {
  const raw = JSON.stringify({
    filter: filter,
    limit: 10000,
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
  return data?.hits
}
