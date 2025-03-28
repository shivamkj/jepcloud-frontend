// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { toCanvas } from 'qrcode'

export function renderQrCode(divId: string, qrCodeData: string): Promise<void> {
  return new Promise((resolve, reject) => {
    // Generate QR code as a canvas element
    toCanvas(document.getElementById(divId), qrCodeData, { errorCorrectionLevel: 'high' }, (err: any) => {
      if (err) return reject(err)
      resolve()
    })
  })
}
