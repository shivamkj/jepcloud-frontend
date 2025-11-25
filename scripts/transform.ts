// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import * as fs from 'fs'

function applyReplacements(content: string): string {
  // Fix Imports
  content = content.replace("'lucide-react'", "'icons/lucide-react'")
  content = content.replace("'react-hook-form'", "'core/form'")
  content = content.replaceAll(/@\/components\/ui\/(\w+)/g, (imports, module: string) => {
    const replaceWith = uiImportChanges[module] as string | undefined
    if (replaceWith == null) throw new Error('replacement not found for ' + imports)
    return replaceWith
  })

  // Change zod schema to our schema
  if (content.includes('zodResolver')) {
    content = content.replace(/resolver: zodResolver\(.*/, '')
    content = content.replace(`import { zodResolver } from '@hookform/resolvers/zod'`, '')
  }
  const match = /z.object\(/.exec(content)
  if (match) {
    content = "import { s,  InferType } from 'fe/core/form'\n" + content
    content = content.replace(`import * as z from 'zod'`, '')
    content = content.replaceAll(/z.object\((.|\n)+}\)/g, (found) => found.replaceAll('z.', 's.'))
    content = content.replace('z.infer', 'InferType')
    content = content.replaceAll('min(', 'minVal(')
    content = content.replaceAll('max(', 'maxVal(')
    content = content.replaceAll(/.default\(.*\)/g, '')
  }

  // Fix some ui component changes
  if (content.includes('<Accordion')) {
    content = content.replaceAll(/<Accordion .*>/g, (s) => {
      let modified = s.replace('collapsible', '')
      modified = modified.replace('type="single"', '')
      modified = modified.replace('type="multi"', 'multi')
      return modified
    })
  }

  return content
}

const uiImportChanges: Record<string, string> = {
  card: 'ui/basic/card',
  label: 'ui/inputs/label',
  badge: 'ui/basic/badge',
  separator: 'ui/utils/separator',
  accordion: 'ui/interactive/accordion',
  alert: 'ui/notify/alert',
  button: 'ui/basic/button',
  checkbox: 'ui/inputs/checkbox',
  dropdown: 'ui/interactive/dropdown',
  input: 'ui/inputs/input',
  select: 'ui/inputs/select',
  switch: 'ui/inputs/switch',
  table: 'ui/basic/table',
  textarea: 'ui/inputs/text-area'
}

function main() {
  const args = process.argv.slice(2)

  if (args.length < 1) {
    console.error('Usage: ts-node script.ts <fileName>')
    process.exit(1)
  }

  const fileName = args[0]
  const existingContent = fs.readFileSync(fileName, 'utf8')

  const updatedContent = applyReplacements(existingContent)

  // Format as per root prettier config
  // const formatOptions = { ...rootPackage.prettier, parser: 'typescript' }
  // const formattedContent = await format(updatedContent, formatOptions as Partial<RequiredOptions>)

  fs.writeFileSync(fileName, updatedContent)
}

main()
