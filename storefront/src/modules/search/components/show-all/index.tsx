import { Container, Text } from "@medusajs/ui"
import { useHits, useSearchBox } from "react-instantsearch-hooks-web"

import InteractiveLink from "@modules/common/components/interactive-link"
import { Button } from "src/components/ui/button"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const ShowAll = () => {
  const { hits } = useHits()
  const { query } = useSearchBox()
  const width = typeof window !== "undefined" ? window.innerWidth : 0

  if (query === "") return null
  if (hits.length > 0 && hits.length <= 6) return null

  if (hits.length === 0) {
    return (
      <Container
        className="flex gap-2 justify-center h-fit py-2 rounded-none"
        data-testid="no-search-results-container"
      >
        <Text>No results found.</Text>
      </Container>
    )
  }

  return (
    <div className="flex gap-2 justify-center items-center h-fit py-4 small:py-2">
      {/* <Text>Showing the first {width > 640 ? 6 : 3} results.</Text> */}
      <Button asChild>
        <LocalizedClientLink href={`/shop`}>View all</LocalizedClientLink>
      </Button>
    </div>
  )
}

export default ShowAll
