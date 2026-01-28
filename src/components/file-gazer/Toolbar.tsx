"use client";

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { GenericFileIcon } from './icons';
import { Minus, Plus, ArrowLeft, Share2 } from 'lucide-react';

interface ToolbarProps {
  fileName: string;
  zoomLevel: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  onShare: () => void;
}

export function Toolbar({ fileName, zoomLevel, onZoomIn, onZoomOut, onReset, onShare }: ToolbarProps) {
  return (
    <Card className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 p-2 shadow-2xl animate-in slide-in-from-bottom-10 fade-in-0 duration-300">
      <Button variant="ghost" size="icon" onClick={onReset} aria-label="Go back">
        <ArrowLeft className="h-5 w-5" />
      </Button>
      <div className="flex items-center gap-2 pr-2 border-r">
        <GenericFileIcon className="h-5 w-5 text-muted-foreground" />
        <span className="text-sm font-medium truncate max-w-xs">{fileName}</span>
      </div>
      <div className="flex items-center gap-2 pr-2 border-r">
        <Button variant="ghost" size="icon" onClick={onZoomOut} disabled={zoomLevel <= 0.5} aria-label="Zoom out">
          <Minus className="h-5 w-5" />
        </Button>
        <span className="text-sm font-semibold w-12 text-center tabular-nums">
          {Math.round(zoomLevel * 100)}%
        </span>
        <Button variant="ghost" size="icon" onClick={onZoomIn} disabled={zoomLevel >= 2} aria-label="Zoom in">
          <Plus className="h-5 w-5" />
        </Button>
      </div>
      <Button variant="ghost" size="icon" onClick={onShare} aria-label="Share file">
        <Share2 className="h-5 w-5" />
      </Button>
    </Card>
  );
}
