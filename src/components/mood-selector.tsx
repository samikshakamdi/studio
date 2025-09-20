'use client';

import React, { useState } from 'react';
import { Smile, Meh, Frown, HeartPulse } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

type Mood = 'Happy' | 'Calm' | 'Sad' | 'Anxious';

const moods: { name: Mood; icon: React.ElementType, color: string }[] = [
  { name: 'Happy', icon: Smile, color: 'text-green-500' },
  { name: 'Calm', icon: Meh, color: 'text-blue-500' },
  { name: 'Sad', icon: Frown, color: 'text-gray-500' },
  { name: 'Anxious', icon: HeartPulse, color: 'text-orange-500' },
];

export function MoodSelector() {
  const [selectedMood, setSelectedMood] = useState<Mood>('Calm');

  return (
    <div className="flex items-center gap-1 p-1 border rounded-full bg-card shadow-sm">
      <TooltipProvider delayDuration={0}>
        {moods.map(({ name, icon: Icon, color }) => (
          <Tooltip key={name}>
            <TooltipTrigger asChild>
              <Button
                variant={selectedMood === name ? 'secondary' : 'ghost'}
                size="icon"
                className={cn(
                    "rounded-full transition-all duration-300",
                    selectedMood === name && color,
                    selectedMood === name ? 'w-10 h-10' : 'w-8 h-8'
                )}
                onClick={() => setSelectedMood(name)}
              >
                <Icon className="w-5 h-5" />
                <span className="sr-only">{name}</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Feeling {name}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </TooltipProvider>
    </div>
  );
}
