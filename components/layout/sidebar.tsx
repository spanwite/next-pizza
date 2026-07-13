import { SidebarContent } from "./sidebar-content"

export function Sidebar() {
  return (
    <aside className="sticky top-[calc(var(--header-height)+1rem)] hidden h-fit max-h-[calc(100vh-var(--header-height)-2.5rem)] w-80 overflow-auto rounded-lg border p-4 md:block">
      <SidebarContent />
    </aside>
  )
}
