// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

interface CheckboxProps {
  id?: string
  name?: string
  checked?: boolean
  disabled?: boolean
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  ref?: React.Ref<HTMLInputElement>
}

// Have not added InputError in Checkbox, as different usage require different layouts,
// if using Checkbox as required field, must add InputError

export function Checkbox(props: CheckboxProps) {
  return <input type="checkbox" className="size-4 rounded accent-primary-600" {...props} />
}
