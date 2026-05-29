# Redux

## Структура

```
src/redux/
├── slices/
│   ├── counterSlice.ts   ← пример slice
│   └── index.ts
├── hooks/
│   ├── default.ts        ← useAppDispatch, useAppSelector, useAppStore
│   ├── useActions.ts     ← хелпер для биндинга actions
│   └── index.ts
├── store.ts              ← configureStore + типы
├── interfaces.ts         ← AppThunk
├── index.ts              ← публичный API
└── REDUX.md
```

---

## Создать новый slice

```ts
// src/redux/slices/mySlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface MyState {
  value: string
}

const initialState: MyState = {
  value: "",
}

const mySlice = createSlice({
  name: "my",
  initialState,
  reducers: {
    setValue(state, action: PayloadAction<string>) {
      state.value = action.payload
    },
    reset(state) {
      state.value = initialState.value
    },
  },
})

export const myActions = mySlice.actions
export const myReducer = mySlice.reducer
```

Зарегистрировать в `slices/index.ts`:

```ts
export { myReducer, myActions } from "./mySlice"
```

Добавить в `store.ts`:

```ts
import { myReducer } from "./slices"

reducer: {
  my: myReducer,
}
```

Добавить в `redux/index.ts`:

```ts
export { myActions } from "./slices"
```

---

## Использование в компоненте

```tsx
"use client"

import { useAppSelector, useActions } from "@/redux"
import { counterActions } from "@/redux"

export function Counter() {
  const value = useAppSelector((state) => state.counter.value)
  const { increment, decrement, reset, incrementByAmount } = useActions(counterActions)

  return (
    <div>
      <p>{value}</p>
      <button onClick={increment}>+1</button>
      <button onClick={decrement}>-1</button>
      <button onClick={() => incrementByAmount(5)}>+5</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}
```

---

## Импорты

Всё импортируется из одного места:

```ts
import {
  useAppSelector,
  useAppDispatch,
  useActions,
  counterActions,   // ← конкретные actions
} from "@/redux"
```

---

## AppThunk (асинхронные действия)

```ts
// src/redux/slices/mySlice.ts
import type { AppThunk } from "@/redux"

export const fetchSomething = (): AppThunk => async (dispatch) => {
  const data = await fetch("/api/something").then((r) => r.json())
  dispatch(myActions.setValue(data.value))
}
```

```tsx
"use client"

import { useAppDispatch } from "@/redux"
import { fetchSomething } from "@/redux/slices"

export function MyComponent() {
  const dispatch = useAppDispatch()

  return <button onClick={() => dispatch(fetchSomething())}>Загрузить</button>
}
```
