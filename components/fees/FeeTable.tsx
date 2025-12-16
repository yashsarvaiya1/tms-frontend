import { Fee } from '@/models/fee';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2, DollarSign, Hash } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface FeeTableProps {
  fees: Fee[];
  onEdit: (fee: Fee) => void;
  onDelete: (id: string) => void;
  viewMode?: 'card' | 'table';
}

export default function FeeTable({ fees, onEdit, onDelete, viewMode = 'card' }: FeeTableProps) {
  const getMediumColor = (medium: string) => {
    const colors: Record<string, string> = {
      HINDI: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
      GUJARATI: 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300',
      ENGLISH: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300',
    };
    return colors[medium] || 'bg-gray-100 text-gray-800';
  };

  if (fees.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <DollarSign className="h-12 w-12 text-muted-foreground/50 mb-3" />
          <p className="text-sm text-muted-foreground">No fees found. Add your first fee!</p>
        </CardContent>
      </Card>
    );
  }

  // Card View (Mobile-first, optional on desktop)
  if (viewMode === 'card') {
    return (
      <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {fees.map((fee) => (
          <Card key={fee.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1 flex-1 min-w-0">
                  <Badge className={getMediumColor(fee.medium)} variant="secondary">
                    {fee.medium}
                  </Badge>
                  <h3 className="font-semibold text-lg truncate">{fee.standard}</h3>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => onEdit(fee)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => onDelete(fee.id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Hash className="h-3 w-3" />
                  Order
                </span>
                <span className="font-medium">{fee.order}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <DollarSign className="h-4 w-4" />
                  Amount
                </span>
                <span className="text-xl font-bold text-primary">₹{fee.amount}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  // Table View (Desktop)
  return (
    <div className="rounded-md border overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Medium</TableHead>
            <TableHead>Standard</TableHead>
            <TableHead>Order</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {fees.map((fee) => (
            <TableRow key={fee.id}>
              <TableCell>
                <Badge className={getMediumColor(fee.medium)} variant="secondary">
                  {fee.medium}
                </Badge>
              </TableCell>
              <TableCell className="font-medium">{fee.standard}</TableCell>
              <TableCell>{fee.order}</TableCell>
              <TableCell className="font-semibold text-primary">₹{fee.amount}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(fee)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(fee.id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
