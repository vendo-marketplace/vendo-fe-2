import { LangSwitcher } from "../components"

export function HeaderFeature() {
  return (
    <header className="border-b border-border bg-background">
      <div className="container-app h-14 flex items-center justify-between">
        <span className="font-bold text-foreground">Vendo</span>
        <LangSwitcher />
      </div>
    </header>
  )
}
