'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { TriangleAlert } from 'lucide-react';

type CrisisAlertDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CrisisAlertDialog({ open, onOpenChange }: CrisisAlertDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <TriangleAlert className="w-6 h-6 text-destructive" />
            Immediate Support Available
          </AlertDialogTitle>
          <AlertDialogDescription className="py-4">
            It sounds like you are going through a difficult time. Please know that there are people who want to support you.
            <br /><br />
            For immediate help, you can connect with people who can support you by calling or texting 988 anytime in the US and Canada. In the UK, you can call 111. In India, you can call 111.
            <br /><br />
            These services are free, confidential, and available 24/7.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction onClick={() => onOpenChange(false)}>
            Close
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
