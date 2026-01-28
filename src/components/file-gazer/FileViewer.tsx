"use client";

import { useEffect, useState } from 'react';
import { DocxViewer } from './DocxViewer';
import { PdfViewer } from './PdfViewer';
import { XlsxViewer } from './XlsxViewer';
import { Skeleton } from '@/components/ui/skeleton';

interface FileViewerProps {
  file: File;
  zoomLevel: number;
}

type FileType = 'pdf' | 'docx' | 'xlsx' | null;

export function FileViewer({ file, zoomLevel }: FileViewerProps) {
  const [fileType, setFileType] = useState<FileType>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const extension = file.name.split('.').pop()?.toLowerCase();
    
    // Simulate loading time for transitions
    const timer = setTimeout(() => {
        if (extension === 'pdf') {
            setFileType('pdf');
        } else if (extension === 'docx') {
            setFileType('docx');
        } else if (extension === 'xlsx') {
            setFileType('xlsx');
        } else {
            setFileType(null);
        }
        setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [file]);

  const renderViewer = () => {
    if (!file) return null;

    switch (fileType) {
      case 'pdf':
        return <PdfViewer file={file} />;
      case 'docx':
        return <DocxViewer file={file} />;
      case 'xlsx':
        return <XlsxViewer file={file} />;
      default:
        return null;
    }
  };
  
  if (isLoading) {
    return (
        <div className="w-full max-w-4xl p-8 space-y-4 bg-card rounded-lg shadow-lg">
            <Skeleton className="h-12 w-1/2" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-3/4" />
            <div className="pt-8">
                <Skeleton className="h-40 w-full" />
            </div>
        </div>
    )
  }

  return (
    <div
      className="transform transition-transform duration-300 ease-in-out origin-center animate-in fade-in-0 zoom-in-95 w-full h-full flex justify-center items-start"
      style={{ transform: `scale(${zoomLevel})` }}
    >
      {renderViewer()}
    </div>
  );
}
