// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

// @ts-expect-error
import { minify } from 'html-minifier-terser'
import { cp, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

await main()

async function main() {
  const outputDir = './dist'

  await minifyHtmlFiles(`${outputDir}/index.html`)

  await cp(resolve('web-root/public'), resolve(`${outputDir}/public`), { recursive: true })
}

async function minifyHtmlFiles(filePath: string) {
  let htmlContent = await readFile(filePath, 'utf-8')
  // eslint-disable-next-line
  htmlContent = await minify(htmlContent, {
    removeComments: true,
    preserveLineBreaks: false,
    collapseWhitespace: true,
  })
  await writeFile(filePath, htmlContent)
}
