import { useMemo } from "react"
import { bindActionCreators, type ActionCreatorsMapObject } from "redux"
import { useAppDispatch } from "./default"

export function useActions<T extends ActionCreatorsMapObject>(actions: T) {
  const dispatch = useAppDispatch()

  return useMemo(() => bindActionCreators(actions, dispatch), [actions, dispatch])
}
