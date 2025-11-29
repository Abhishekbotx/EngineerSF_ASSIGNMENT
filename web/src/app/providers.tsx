'use client'

import {ToastProvider} from './hooks/ToastProvider'

export function AppProviders({children}: {children: React.ReactNode}) {
  return <ToastProvider>{children}</ToastProvider>
}

