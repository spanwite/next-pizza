export function formSearchParamsUrl({
  name,
  value,
  searchParams,
  pathname = "/",
}: {
  name: string
  value: string | number | null | undefined
  searchParams: URLSearchParams
  pathname?: string
}) {
  const params = new URLSearchParams(searchParams.toString())
  if (value || value === 0) {
    params.set(name, value.toString())
  } else {
    params.delete(name)
  }
  return `${pathname}?${params.toString()}`
}
