// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from 'ui/interactive/accordion'

export default {
  title: 'Interactive/Accordion',
  component: Accordion,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
}

export const CollapsibleDemo = {
  render: (_) => (
    <Accordion className="w-80">
      <AccordionItem id="item-1">
        <AccordionTrigger>First Item</AccordionTrigger>
        <AccordionContent>Content for the first item</AccordionContent>
      </AccordionItem>

      <AccordionItem id="item-2">
        <AccordionTrigger>Second Item</AccordionTrigger>
        <AccordionContent>Content for the second item</AccordionContent>
      </AccordionItem>

      <AccordionItem id="item-3">
        <AccordionTrigger>Third Item</AccordionTrigger>
        <AccordionContent>Content for the third item</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  args: {},
}
