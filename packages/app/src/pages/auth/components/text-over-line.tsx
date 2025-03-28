// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

export function TextOverLine({ text }: { text: string }) {
  return (
    <div className="my-8 w-full border-b text-center">
      <span className="foreground inline-block translate-y-1/2 text-sm font-medium text-gray-600">{text}</span>
    </div>
  )
}
