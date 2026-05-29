import type { Action, ThunkAction } from "@reduxjs/toolkit"
import type { RootState } from "./store"

export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>
