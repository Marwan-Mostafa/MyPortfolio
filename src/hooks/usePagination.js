import { useState } from 'react'

// Splits a list into pages and remembers which one is showing.
export default function usePagination(items, perPage) {
  const [selected, setPage] = useState(0)
  const pageCount = Math.ceil(items.length / perPage)
  // If perPage grows (a wider screen), the saved page may no longer exist.
  const page = Math.min(selected, Math.max(pageCount - 1, 0))
  const pageItems = items.slice(page * perPage, (page + 1) * perPage)

  return { page, pageCount, pageItems, setPage }
}
