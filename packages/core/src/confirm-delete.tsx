// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { create } from 'core/lib'
import { RrExclamation } from 'icons/rr/fi-rr-exclamation'
import { RrTrash } from 'icons/rr/fi-rr-trash'
import { useRef, useState } from 'react'
import { Button } from 'ui/core/button'
import { CodeInput } from 'ui/inputs/code-input'
import { Input } from 'ui/inputs/input'
import { Dialog, DialogContent } from 'ui/interactive/dialog'
import { AlertDanger } from 'ui/notify/alert'
import { ErrorMessage, InternalError } from './utils'

const otpLength = 6

type DeleteFunc = () => Promise<void>
type VerifyOtpFunc = (otp: string) => Promise<boolean>

interface DeleteOptions {
  resourceName: string
  resourceType: string
  deleteResource: DeleteFunc
  requireOtp?: boolean
}

interface DeleteConfirmStore {
  isOpen: boolean
  deleting: boolean
  deleteOptions: DeleteOptions | undefined
  error: ErrorMessage | undefined
  verifyOtp: VerifyOtpFunc | undefined
  initVerifyOtpFunc: (func: VerifyOtpFunc) => void
  confirmDelete: (options: DeleteOptions) => void
  closeDialog: () => void
  delete: (otp?: string) => Promise<void>
}

export const useDeleteConfirm = create<DeleteConfirmStore>((set, get) => ({
  isOpen: false,
  deleting: false,
  error: undefined,
  deleteOptions: undefined,
  verifyOtp: undefined,

  initVerifyOtpFunc: (verifyFunc) => {
    if (get().verifyOtp == null) {
      console.warn('verify function already initialized')
      return
    }
    set({ verifyOtp: verifyFunc })
  },

  confirmDelete: (options) => set({ isOpen: true, deleteOptions: options, error: undefined }),

  closeDialog: () => set({ isOpen: false }),

  delete: async (otp) => {
    try {
      set({ error: undefined, deleting: true })
      const { deleteOptions, verifyOtp } = get()
      if (deleteOptions == null) throw new Error('delete options not found')
      if (deleteOptions.requireOtp) {
        const correct = await verifyOtp!(otp!)
        if (!correct) throw new InternalError('Invalid OTP', 400, 'Please enter correct OTP')
      }
      await deleteOptions.deleteResource()
      set({ isOpen: false, deleting: false })
    } catch (error) {
      set({ error: window.describeError(error), deleting: false })
    }
  },
}))

export function confirmDelete(
  deleteResource: DeleteFunc,
  resourceName: string,
  resourceType: string,
  requireOtp?: boolean
) {
  useDeleteConfirm.getState().confirmDelete({ deleteResource, resourceName, resourceType, requireOtp })
}

export function ConfirmDeleteDialog() {
  const isOpen = useDeleteConfirm((s) => s.isOpen)
  const { closeDialog } = useDeleteConfirm.getState()

  return (
    <Dialog open={isOpen} setOpen={(isOpen) => !isOpen && closeDialog()}>
      {isOpen && <ConfirmDialogContent />}
    </Dialog>
  )
}

function ConfirmDialogContent() {
  const deleting = useDeleteConfirm((s) => s.deleting)
  const error = useDeleteConfirm((s) => s.error)

  const { deleteOptions, closeDialog } = useDeleteConfirm.getState()
  const { resourceName, resourceType, requireOtp } = deleteOptions!

  const [inputCompleted, setInputCompleted] = useState(false)
  const [otpCompleted, setOtpCompleted] = useState(!requireOtp)
  const otpRef = useRef<HTMLInputElement>(null)

  function onOtpEnter(otp: string) {
    const otpCompleted = otp.length == otpLength
    setOtpCompleted(otpCompleted)
  }

  return (
    <DialogContent className="m-4 max-w-md rounded-xl bg-gray-50 p-8" center>
      <div className="flex flex-col gap-y-1.5 text-left">
        <div className="flex items-center gap-2">
          <RrExclamation className="size-4" />
          <h4 className="text-lg font-semibold leading-none tracking-tight">Delete {resourceType}</h4>
        </div>

        <div className="pt-2 text-sm text-gray-800">
          This action is irreversible. The {resourceType} <span className="font-semibold">{resourceName}</span> will be
          permanently deleted.
        </div>
      </div>

      <div className="flex flex-col gap-y-4 py-2">
        <div className="rounded-md border p-3 text-sm">
          <p>
            To confirm, please type <span className="font-semibold">{resourceName}</span> below.
          </p>
        </div>

        <Input
          id="resource-name"
          label={resourceType + ' name'}
          onChange={(e) => setInputCompleted(e.target.value == resourceName)}
          placeholder={`Type ${resourceName} to confirm`}
          className="w-full"
        />

        {requireOtp && (
          <div className="flex flex-col gap-y-2">
            <label htmlFor="otp-code" className="text-sm font-medium">
              One-time password
            </label>
            <CodeInput inputRef={otpRef} onComplete={onOtpEnter} />
            <p className="text-xs">Please enter the 2FA code for additional security.</p>
          </div>
        )}
      </div>

      {error != null && <AlertDanger title={error.message} description={error.description} className="mb-2" />}

      <div className="flex flex-row justify-between gap-x-2">
        <Button variant="outline" onClick={closeDialog}>
          Cancel
        </Button>
        <Button
          variant="destructive"
          size="sm"
          onClick={(_) => useDeleteConfirm.getState().delete(otpRef.current?.value)}
          disabled={!(otpCompleted && inputCompleted)}
          loading={deleting}
          className="gap-1">
          <RrTrash className="size-4" />
          Delete {resourceType}
        </Button>
      </div>
    </DialogContent>
  )
}
