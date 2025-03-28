// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

declare module 'qrcode' {
  export function toCanvas(
    canvas: any,
    text: string,
    options: Record<string, any>,
    callback: (error: Error | null | undefined) => void
  ): void
}
