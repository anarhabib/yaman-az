'use client';

import * as React from 'react';
import { cn } from 'cn';
import { Accordion as AccordionPrimitive } from 'radix-ui';
import { ChevronDownIcon } from 'lucide-react';

function Accordion({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn('flex w-full flex-col', className)}
      {...props}
    />
  );
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn('not-last:border-b', className)}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  heading: Heading = 'div',
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger> & {
  // Radix defaults to <h3>; use a heading only where the page needs one.
  heading?: 'div' | 'h2';
}) {
  return (
    <AccordionPrimitive.Header asChild>
      <Heading className="flex">
        <AccordionPrimitive.Trigger
          data-slot="accordion-trigger"
          className={cn(
            'group/accordion-trigger relative flex min-h-14 flex-1 cursor-pointer items-center justify-between gap-4 rounded-lg border border-transparent py-3 text-left text-base font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:after:border-ring disabled:pointer-events-none disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ml-auto **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-foreground',
            className,
          )}
          {...props}
        >
          {children}
          <ChevronDownIcon
            data-slot="accordion-trigger-icon"
            className="pointer-events-none shrink-0 transition-transform duration-250 ease-smooth-out group-aria-expanded/accordion-trigger:-scale-y-100 motion-reduce:transition-none"
          />
        </AccordionPrimitive.Trigger>
      </Heading>
    </AccordionPrimitive.Header>
  );
}

// Always mounted, so closed panels stay in the HTML and in form data.
// Height motion adapted from transitions.dev ("accordion"). It sits on an
// inner element: Radix turns transitions off on its own node to measure it.
function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      forceMount
      data-slot="accordion-content"
      className="group/accordion-content"
      {...props}
    >
      <div className="invisible grid grid-rows-[0fr] opacity-0 transition-all duration-300 ease-smooth-out group-data-open/accordion-content:visible group-data-open/accordion-content:grid-rows-[1fr] group-data-open/accordion-content:opacity-100 motion-reduce:transition-none">
        <div className="min-h-0 overflow-hidden">
          <div className={cn('px-0.5 pt-1 pb-4', className)}>{children}</div>
        </div>
      </div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
