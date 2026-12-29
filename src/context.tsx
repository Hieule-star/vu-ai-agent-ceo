import { createContext, useContext } from 'react'
import type { Content, Lang } from './data/content'

export type Theme = 'light' | 'dark'

export interface AppState {
  lang: Lang
  setLang: (lang: Lang) => void
  theme: Theme
  toggleTheme: () => void
  t: Content
}

export const AppContext = createContext<AppState | null>(null)

export function useApp(): AppState {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppContext.Provider>')
  return ctx
}
