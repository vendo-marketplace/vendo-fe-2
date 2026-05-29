"use client"

import { useMemo, type ReactNode } from "react"
import { Provider } from "react-redux"
import { makeStore, type AppStore } from "@/redux"

export function StoreProvider({ children }: { children: ReactNode }) {
  const store = useMemo<AppStore>(() => makeStore(), [])

  return <Provider store={store}>{children}</Provider>
}
