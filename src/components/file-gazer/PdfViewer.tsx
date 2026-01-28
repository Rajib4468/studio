import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from 'react';

interface PdfViewerProps {
    file: File;
}

export function PdfViewer({ file }: PdfViewerProps) {
    const [fileUrl, setFileUrl] = useState<string>('');

    useEffect(() => {
        if (file) {
            const url = URL.createObjectURL(file);
            setFileUrl(url);

            return () => {
                URL.revokeObjectURL(url);
            };
        }
    }, [file]);

    if (!fileUrl) {
        return null;
    }
    
    return (
        <Card className="w-full max-w-4xl shadow-lg h-[85vh]">
            <CardContent className="p-0 h-full">
                <iframe src={fileUrl} title={file.name} width="100%" height="100%" className="border-0 rounded-lg" />
            </CardContent>
        </Card>
    );
}
