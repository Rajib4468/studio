import { FileText, FileSpreadsheet, FileUp, FileCode, File as FileIcon } from 'lucide-react';

export const PdfIcon = (props: React.ComponentProps<typeof FileText>) => (
  <FileText {...props} />
);

export const DocxIcon = (props: React.ComponentProps<typeof FileCode>) => (
    <FileCode {...props} />
);

export const XlsxIcon = (props: React.ComponentProps<typeof FileSpreadsheet>) => (
  <FileSpreadsheet {...props} />
);

export const UploadIcon = (props: React.ComponentProps<typeof FileUp>) => (
    <FileUp {...props} />
);

export const GenericFileIcon = (props: React.ComponentProps<typeof FileIcon>) => (
    <FileIcon {...props} />
);
