import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const data = [
  { id: 1, product: "Widget A", region: "North", sales: 1500, quarter: "Q1" },
  { id: 2, product: "Widget B", region: "South", sales: 2200, quarter: "Q1" },
  { id: 3, product: "Widget A", region: "East", sales: 1800, quarter: "Q1" },
  { id: 4, product: "Widget C", region: "West", sales: 950, quarter: "Q1" },
  { id: 5, product: "Widget B", region: "North", sales: 2500, quarter: "Q2" },
  { id: 6, product: "Widget A", region: "South", sales: 1300, quarter: "Q2" },
  { id: 7, product: "Widget C", region: "East", sales: 1100, quarter: "Q2" },
  { id: 8, product: "Widget B", region: "West", sales: 2800, quarter: "Q2" },
];

export function XlsxViewer() {
  return (
    <Card className="w-full max-w-5xl shadow-lg">
      <CardContent className="p-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-bold">ID</TableHead>
              <TableHead className="font-bold">Product</TableHead>
              <TableHead className="font-bold">Region</TableHead>
              <TableHead className="font-bold">Quarter</TableHead>
              <TableHead className="font-bold text-right">Sales</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.product}</TableCell>
                <TableCell>{row.region}</TableCell>
                <TableCell>{row.quarter}</TableCell>
                <TableCell className="text-right">${row.sales.toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
