'use client'

import { usePathname } from 'next/navigation';
import React from 'react';
import { MoodSelector } from '@/components/mood-selector';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { ThemeToggle } from '@/components/theme-toggle';

const pageTitles: { [key: string]: string } = {
  '/': 'AI Chat',
  '/conversation-log': 'Conversation Log',
  '/settings': 'Settings',
};

export default function PageHeader() {
  const pathname = usePathname();
  const title = pageTitles[pathname] || 'Empath AI';

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center shrink-0 gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
       <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <h1 className="text-xl font-semibold md:text-2xl font-headline">{title}</h1>
      <div className="ml-auto flex items-center gap-4">
        <MoodSelector />
        <ThemeToggle />
      </div>
    </header>
  );
}
