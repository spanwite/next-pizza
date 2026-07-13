import { SidebarContent } from "@/components/sidebar-content"

export function Sidebar() {
  return (
    <aside className="hidden w-80 md:block">
      <div className="sticky top-[calc(var(--header-height)+2rem)]">
        <div className="rounded-lg border p-4">
          <SidebarContent />
        </div>
      </div>
    </aside>
  )
}
