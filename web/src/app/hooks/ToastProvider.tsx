'use client'
import {createContext, useCallback, useContext, useEffect, useState} from 'react'
import { Toast as ToastType, ToastContextValue } from '../types';

const ToastContext = createContext<ToastContextValue | undefined>(undefined)

function Toast({id, message, onRemove}: {id: number; message: string; onRemove: (id: number) => void}) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const showTimer = setTimeout(() => setIsVisible(true), 10)
    const hideTimer = setTimeout(() => setIsVisible(false), 1500)
    const removeTimer = setTimeout(() => onRemove(id), 1800)

    return () => {
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
      clearTimeout(removeTimer)
    }
  }, [id, onRemove])

  return (
    <div
      className={`bg-black z-5000 text-white px-5 py-3 rounded-xl shadow-2xl border border-white/10 min-w-60 text-sm tracking-wide transform transition-all duration-300 origin-bottom-right ${
        isVisible ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
      }`}
    >
      {message}
    </div>
  )
}

export function ToastProvider({children}: {children: React.ReactNode}) {
  const [toasts, setToasts] = useState<ToastType[]>([])

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback((message: string) => {
    const id = Date.now()
    setToasts((prev) => [...prev, {id, message}])
  }, [])

  return (
    <ToastContext.Provider value={{showToast}}>
      {children}
      <div className="fixed Z-5000 bottom-8 right-4 flex flex-col gap-3 z-1100 pointer-events-none">
        {toasts.map((toast) => (
          <Toast key={toast.id} {...toast} onRemove={removeToast} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return context
}

