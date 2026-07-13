export function formSearchParamsUrl({
  name,
  value,
  searchParams,
  pathname = window.location.pathname,
  hash = window.location.hash,
}: {
  name?: string | null
  value?: string | number | null
  searchParams: URLSearchParams | string
  pathname?: string
  hash?: string
}) {
  const params = new URLSearchParams(searchParams.toString())
  if (name) {
    if (value || value === 0) {
      params.set(name, value.toString())
    } else {
      params.delete(name)
    }
  }
  return `${pathname}?${params.toString()}${hash}`
}
