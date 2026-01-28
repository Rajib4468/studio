"use client";

import { useState } from 'react';
import { FileSelect } from '@/components/file-gazer/FileSelect';
import { FileViewer } from '@/components/file-gazer/FileViewer';
import { Toolbar } from '@/components/file-gazer/Toolbar';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showUnsupportedFileAlert, setShowUnsupportedFileAlert] = useState(false);
  const { toast } = useToast();

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setZoomLevel(1);
  };
  
  const handleUnsupportedFile = () => {
    setShowUnsupportedFileAlert(true);
    setTimeout(() => {
        setShowUnsupportedFileAlert(false);
    }, 4000);
  }

  const handleReset = () => {
    setFile(null);
  };

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.1, 2));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 0.1, 0.5));
  };

  const handleShare = async () => {
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: file.name,
          text: `Check out this file: ${file.name}`,
        });
      } catch (error) {
        console.error('Error sharing file:', error);
        toast({
            variant: "destructive",
            title: "Error sharing file",
            description: "There was an error trying to share your file.",
        });
      }
    } else {
        toast({
            variant: "destructive",
            title: "Sharing not supported",
            description: "Your browser does not support sharing files.",
        });
    }
  };
  
  const PageHeader = () => (
    <header className="absolute top-0 left-0 right-0 p-4 flex justify-start items-center z-10">
      <div className="flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-primary">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM6 20V4h7v5h5v11H6z"/>
          <path d="M10.5 15.5l-2-2-1.41 1.41L10.5 18.33l5.91-5.92-1.41-1.41-4.5 4.5z"/>
        </svg>
        <h1 className="text-xl font-bold font-headline text-foreground">File Gazer</h1>
      </div>
    </header>
  );

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-auto p-4 pt-20 bg-background">
      <PageHeader />

      {showUnsupportedFileAlert && (
         <Alert variant="destructive" className="absolute top-20 max-w-lg mb-4 animate-in fade-in-0 slide-in-from-top-5">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Unsupported File Type</AlertTitle>
            <AlertDescription>
                Please select a PDF, DOCX, or XLSX file.
            </AlertDescription>
        </Alert>
      )}

      {!file ? (
        <FileSelect onFileSelect={handleFileSelect} onUnsupportedFile={handleUnsupportedFile} />
      ) : (
        <>
          <div className="flex-1 w-full flex items-center justify-center p-4">
             <FileViewer file={file} zoomLevel={zoomLevel} />
          </div>
          <Toolbar
            fileName={file.name}
            zoomLevel={zoomLevel}
            onZoomIn={handleZoomIn}
            onZoomOut={handleZoomOut}
            onReset={handleReset}
            onShare={handleShare}
          />
        </>
      )}
    </main>
  );
}
