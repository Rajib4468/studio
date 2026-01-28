import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useEffect, useState } from 'react';
import * as XLSX from 'xlsx';
import { Skeleton } from "@/components/ui/skeleton";

interface XlsxViewerProps {
    file: File;
}

export function XlsxViewer({ file }: XlsxViewerProps) {
  const [data, setData] = useState<{ header: string[], rows: any[][] }>({ header: [], rows: [] });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (file) {
      setIsLoading(true);
      const reader = new FileReader();
      reader.onload = (evt) => {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const sheetData: any[][] = XLSX.utils.sheet_to_json(ws, { header: 1 });
        if (sheetData.length > 0) {
          setData({ header: sheetData[0] || [], rows: sheetData.slice(1) });
        }
        setIsLoading(false);
      };
      reader.readAsBinaryString(file);
    }
  }, [file]);

  return (
    <Card className="w-full max-w-5xl shadow-lg">
      <CardContent className="p-6">
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                {data.header.map((h, i) => <TableHead key={i} className="font-bold">{h}</TableHead>)}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.rows.map((row, i) => (
                <TableRow key={i}>
                  {data.header.map((_, j) => <TableCell key={j}>{row[j]}</TableCell>)}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
