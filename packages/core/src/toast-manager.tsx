// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { createPortal } from 'react-dom'
import { Toast, ToastConfig } from 'ui/notify/toast'
import { create } from 'zustand'
import { shortId } from './utils'

interface ToastState {
  toasts: ToastConfig[]
}

const useToast = create<ToastState>(() => ({
  toasts: [],
}))

function addToast(id: string | undefined, toast: Omit<ToastConfig, 'id'>) {
  if (id) {
    const exists = useToast.getState().toasts.some((t) => t.id == id)
    if (exists) return
  }
  const newToast = { ...toast, id: id ?? shortId() }
  useToast.setState((prev) => ({ toasts: [newToast, ...prev.toasts] }))
}

interface OptionalParam {
  id?: string
  description?: string
}

export const toast = {
  success: function success(title: string, { description, id }: OptionalParam = {}) {
    addToast(id, { title, description, type: 'success' })
  },
  error: function error(title: string, { description, id }: OptionalParam = {}) {
    addToast(id, { title, description, type: 'error' })
  },
  default: function _default(title: string, { description, id }: OptionalParam = {}) {
    addToast(id, { title, description, type: 'default' })
  },
}

export function removeToast(id: string) {
  useToast.setState((prev) => ({ toasts: prev.toasts.filter((toast) => toast.id !== id) }))
}

export function ToastManager() {
  const toasts = useToast((s) => s.toasts)

  return (
    <>
      {createPortal(
        <div className="fixed right-0 top-0 z-50 m-4 flex flex-col items-end gap-3">
          {toasts.map((toast) => (
            <div key={toast.id} className="animate-slide-in transition-all duration-300 ease-out">
              <Toast onClose={removeToast} {...toast} />
            </div>
          ))}
        </div>,
        document.getElementById('toast')!
      )}
    </>
  )
}
