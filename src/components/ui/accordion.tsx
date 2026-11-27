'use client';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { Plus } from 'lucide-react';
export function Accordion({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <AccordionPrimitive.Root type="single" collapsible className="faq-list">
      {items.map((item, i) => (
        <AccordionPrimitive.Item
          value={`item-${i}`}
          key={item.question}
          className="faq-item"
        >
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger className="faq-trigger">
              {item.question}
              <Plus size={20} aria-hidden="true" />
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="faq-content">
            <p>{item.answer}</p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
