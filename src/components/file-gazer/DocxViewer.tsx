import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from 'react';
import mammoth from 'mammoth';
import { Skeleton } from "@/components/ui/skeleton";

interface DocxViewerProps {
    file: File;
}

export function DocxViewer({ file }: DocxViewerProps) {
  const [html, setHtml] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (file) {
      setIsLoading(true);
      const reader = new FileReader();
      reader.onloadend = (e) => {
        const arrayBuffer = e.target?.result as ArrayBuffer;
        if (arrayBuffer) {
          mammoth.convertToHtml({ arrayBuffer })
            .then((result) => {
              setHtml(result.value);
              setIsLoading(false);
            })
            .catch((error) => {
              console.error("Error converting docx to html", error);
              setHtml("<p>Could not display this document.</p>");
              setIsLoading(false);
            });
        }
      };
      reader.readAsArrayBuffer(file);
    }
  }, [file]);
  
  return (
    <Card className="w-full max-w-4xl shadow-lg">
        <CardContent className="p-12 leading-relaxed">
            {isLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-6 w-1/2" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ) : (
              <div className="docx-content" dangerouslySetInnerHTML={{ __html: html }} />
            )}
        </CardContent>
    </Card>
  );
}
