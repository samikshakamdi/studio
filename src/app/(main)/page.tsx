'use client';

import React, { useState, useRef, useEffect, useTransition } from 'react';
import { SendHorizonal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { detectCrisisKeywords } from '@/ai/flows/detect-crisis-keywords';
import { useToast } from '@/hooks/use-toast';
import { CrisisAlertDialog } from '@/components/crisis-alert-dialog';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, User } from 'lucide-react';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: string;
};

const empatheticResponses = [
  "Thank you for sharing. It's important to talk about these feelings. I'm here to listen.",
  "That sounds really challenging. I appreciate you opening up to me about it.",
  "I'm hearing that you're going through a lot right now. Please know I'm here for you.",
  "It takes courage to express what you're feeling. I'm here to support you in any way I can.",
  "Remember to be kind to yourself. It's okay to not be okay."
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();
  const [showCrisisAlert, setShowCrisisAlert] = useState(false);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Set initial message on the client to avoid hydration mismatch
    setMessages([
        { id: '1', text: "Hello! I'm Empath AI. How are you feeling today?", sender: 'ai', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
    ]);
  }, []);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  };
  
  useEffect(() => {
    // A small delay to allow the new message to render
    setTimeout(scrollToBottom, 100);
  }, [messages]);


  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    
    startTransition(async () => {
      try {
        const crisisResult = await detectCrisisKeywords({ text: currentInput });
        if (crisisResult.hasCrisisKeywords) {
          setShowCrisisAlert(true);
        }

        // Simulate AI response
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: empatheticResponses[Math.floor(Math.random() * empatheticResponses.length)],
          sender: 'ai',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, aiResponse]);
      } catch (error) {
        console.error('Error:', error);
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not get a response. Please try again.',
        });
        // remove user message if AI fails
        setMessages(prev => prev.filter(m => m.id !== userMessage.id));
      }
    });
  };
  
  return (
    <div className="flex flex-col h-full">
       <CrisisAlertDialog open={showCrisisAlert} onOpenChange={setShowCrisisAlert} />
      <ScrollArea className="flex-1" ref={scrollAreaRef}>
        <div className="p-4 sm:p-6 md:p-8 space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'flex items-start gap-3 animate-in fade-in-50 duration-500',
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.sender === 'ai' && (
                <Avatar className="w-8 h-8 border bg-card">
                  <AvatarFallback><Bot size={18}/></AvatarFallback>
                </Avatar>
              )}
              <div className={cn("flex flex-col gap-1.5", message.sender === 'user' ? 'items-end' : 'items-start')}>
                <div
                  className={cn(
                    'max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-2xl',
                    message.sender === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-card text-card-foreground rounded-bl-none'
                  )}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                </div>
                <p className="text-xs text-muted-foreground px-2">{message.timestamp}</p>
              </div>
              {message.sender === 'user' && (
                 <Avatar className="w-8 h-8 border bg-card">
                  <AvatarFallback><User size={18}/></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
           {isPending && (
            <div className="flex items-start gap-3 justify-start animate-in fade-in-50 duration-500">
               <Avatar className="w-8 h-8 border bg-card">
                  <AvatarFallback><Bot size={18}/></AvatarFallback>
                </Avatar>
              <div className="bg-card text-card-foreground p-3 rounded-2xl rounded-bl-none">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse [animation-delay:0s]"></span>
                    <span className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse [animation-delay:0.2s]"></span>
                    <span className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse [animation-delay:0.4s]"></span>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 bg-background/80 backdrop-blur-sm border-t">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 min-h-[40px] max-h-48 resize-none"
            rows={1}
            onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(e);
                }
            }}
            disabled={isPending}
          />
          <Button type="submit" size="icon" disabled={isPending || !input.trim()}>
            <SendHorizonal className="w-5 h-5" />
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
