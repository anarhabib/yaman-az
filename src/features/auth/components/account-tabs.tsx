'use client';

import type { ReactNode } from 'react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type AccountTab = { value: string; label: string; content: ReactNode };

type AccountTabsProps = { tabs: AccountTab[]; initial: string };

// Written into the address, so a reload or a language switch keeps the tab.
function rememberTab(value: string) {
  window.history.replaceState(null, '', `?tab=${value}`);
}

export function AccountTabs({ tabs, initial }: AccountTabsProps) {
  return (
    <Tabs defaultValue={initial} onValueChange={rememberTab} className="gap-6">
      <TabsList className="w-full rounded-full p-1 group-data-horizontal/tabs:h-auto">
        {tabs.map(({ value, label }) => (
          <TabsTrigger
            key={value}
            value={value}
            // Hover has its own rule: the default one would paint ink on ink.
            className="data-active:bg-ink data-active:text-background data-active:hover:text-background min-h-11 rounded-full text-base"
          >
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map(({ value, content }) => (
        // Kept mounted, so switching tabs does not lose what was typed.
        <TabsContent
          key={value}
          value={value}
          forceMount
          className="flex flex-col gap-5 text-base data-[state=inactive]:hidden"
        >
          {content}
        </TabsContent>
      ))}
    </Tabs>
  );
}
