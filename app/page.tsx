import { Sorting } from "@/components/layout/sorting"
import { Categories } from "@/components/layout/categories"
import { Suspense } from "react"

export default function Page() {
  return (
    <div>
      <div className="sticky top-[calc(var(--header-height)+1rem)] z-10 flex items-center justify-between gap-4 bg-background">
        <Suspense fallback={<div>Loading...</div>}>
          <Categories />
        </Suspense>
        <Suspense fallback={<div>Loading...</div>}>
          <Sorting />
        </Suspense>
      </div>
    </div>
  )
}
