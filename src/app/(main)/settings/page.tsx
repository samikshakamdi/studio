'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

export default function SettingsPage() {
  const [allowAnalysis, setAllowAnalysis] = useState(true);

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-6 lg:p-8">
      <Card>
        <CardHeader>
          <CardTitle>Privacy Settings</CardTitle>
          <CardDescription>
            Manage how your data is used within the app. Your privacy is our priority.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg gap-4">
            <div>
              <Label htmlFor="analysis-switch" className="font-semibold text-base">
                Enable Conversation Analysis
              </Label>
              <p className="text-sm text-muted-foreground mt-1">
                Allow the app to analyze your conversation logs on-demand to provide mood summaries.
              </p>
            </div>
            <Switch
              id="analysis-switch"
              checked={allowAnalysis}
              onCheckedChange={setAllowAnalysis}
              aria-label="Enable or disable conversation analysis"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
