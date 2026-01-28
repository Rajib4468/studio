"use client";

import React, { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DocxIcon, PdfIcon, XlsxIcon, UploadIcon } from './icons';

interface FileSelectProps {
  onFileSelect: (file: File) => void;
  onUnsupportedFile: () => void;
}

export function FileSelect({ onFileSelect, onUnsupportedFile }: FileSelectProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const fileExtension = file.name.split('.').pop()?.toLowerCase();
      if (['pdf', 'docx', 'xlsx'].includes(fileExtension || '')) {
        onFileSelect(file);
      } else {
        onUnsupportedFile();
      }
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-4">
      <Card className="w-full max-w-lg text-center shadow-lg animate-in fade-in-50 zoom-in-95">
        <CardHeader>
          <CardTitle className="text-3xl font-headline tracking-tight">File Gazer</CardTitle>
          <CardDescription>Select a document to view it in your browser.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-center space-x-8 text-muted-foreground">
            <div className="flex flex-col items-center gap-2">
              <PdfIcon className="w-10 h-10" />
              <span>PDF</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <DocxIcon className="w-10 h-10" />
              <span>DOCX</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <XlsxIcon className="w-10 h-10" />
              <span>XLSX</span>
            </div>
          </div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept=".pdf,.docx,.xlsx"
          />
          <Button size="lg" onClick={handleButtonClick} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
            <UploadIcon className="mr-2 h-5 w-5" />
            Choose File
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
