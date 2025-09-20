'use client';

import React, { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { analyzePreviousConversation } from '@/ai/flows/analyze-previous-conversation';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

// Mock data, in a real app this would come from a database
const mockConversationLog = `User: I've been feeling really down lately.
AI: I'm sorry to hear that. Can you tell me more about what's been on your mind?
User: It's just everything. Work is stressful, and I feel so isolated.
AI: It sounds like you're carrying a heavy burden. It's brave of you to talk about it.
User: I guess. I just don't know how to feel better.
AI: Sometimes just acknowledging the feeling is the first step. You've done that today.
`;

export default function ConversationLogPage() {
  const [summary, setSummary] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const hasLog = mockConversationLog && mockConversationLog.trim().length > 0;

  const handleAnalyze = () => {
    startTransition(async () => {
      try {
        const result = await analyzePreviousConversation({ conversationLog: hasLog ? mockConversationLog : '' });
        setSummary(result.summary);
      } catch (error) {
        console.error('Analysis failed:', error);
        toast({
          variant: 'destructive',
          title: 'Analysis Failed',
          description: 'Could not analyze the conversation. Please try again.',
        });
      }
    });
  };

  return (
    <div className="space-y-8 p-4 md:p-6 lg:p-8">
      <Card>
        <CardHeader>
          <CardTitle>Conversation History</CardTitle>
          <CardDescription>
            Review your past conversations. This data is stored securely and is only accessible by you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {hasLog ? (
            <pre className="p-4 bg-muted rounded-md text-sm whitespace-pre-wrap font-body">
              {mockConversationLog}
            </pre>
          ) : (
            <div className="text-center py-12">
                <p className="text-muted-foreground">No conversation logs found.</p>
                <p className="text-sm text-muted-foreground">Start a chat to create your first log!</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>On-Demand Analysis</CardTitle>
          <CardDescription>
            Get a supportive summary of your last conversation's mood. This is powered by AI.
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-[6rem]">
          {isPending ? (
            <div className="space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ) : summary ? (
            <p className="text-sm text-foreground leading-relaxed">{summary}</p>
          ) : (
            <p className="text-sm text-muted-foreground">Click the button below to generate an analysis.</p>
          )}
        </CardContent>
        <CardFooter>
          <Button onClick={handleAnalyze} disabled={isPending || !hasLog}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Analyze Conversation
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
