"use client";

import { RecordPayment } from '@/models/payment';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/helpers';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Eye, Receipt, Calendar, DollarSign, CreditCard } from 'lucide-react';
import { useState } from 'react';

interface PaymentTableProps {
  payments: RecordPayment[];
}

export default function PaymentTable({ payments }: PaymentTableProps) {
  const [selectedPayment, setSelectedPayment] = useState<RecordPayment | null>(null);

  if (payments.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Receipt className="h-12 w-12 text-muted-foreground/50 mb-3" />
          <p className="text-sm text-muted-foreground">No payment records found.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      {/* Mobile Card View */}
      <div className="md:hidden space-y-3">
        {payments.map((payment) => (
          <Card key={payment.id} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1 flex-1 min-w-0">
                  <h3 className="font-semibold text-base truncate">{payment.student_name}</h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {formatDate(payment.created_at)}
                  </div>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setSelectedPayment(payment)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-[95vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto">
                    <PaymentDetailsDialog payment={payment} />
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent className="pt-0 space-y-2">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <DollarSign className="h-3 w-3" />
                  <span>Fee: ₹{payment.fee_amount}</span>
                </div>
                <div className="flex items-center gap-1 font-semibold text-green-600">
                  <CreditCard className="h-3 w-3" />
                  <span>Paid: ₹{payment.total_paid}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {payment.months} month{payment.months > 1 ? 's' : ''}
                </Badge>
                <Badge className="text-xs">
                  {payment.transactions.length} txn{payment.transactions.length > 1 ? 's' : ''}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Fee Amount</TableHead>
              <TableHead>Total Paid</TableHead>
              <TableHead>Months</TableHead>
              <TableHead>Transactions</TableHead>
              <TableHead>Cutoff Date</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payments.map((payment) => (
              <TableRow key={payment.id}>
                <TableCell className="font-medium">{payment.student_name}</TableCell>
                <TableCell>₹{payment.fee_amount}</TableCell>
                <TableCell className="font-semibold text-green-600">₹{payment.total_paid}</TableCell>
                <TableCell>
                  <Badge variant="outline">{payment.months} month(s)</Badge>
                </TableCell>
                <TableCell>
                  <Badge>{payment.transactions.length} txn(s)</Badge>
                </TableCell>
                <TableCell className="text-sm">{formatDate(payment.record_cutoff_date)}</TableCell>
                <TableCell className="text-sm">{formatDate(payment.created_at)}</TableCell>
                <TableCell className="text-right">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="icon" onClick={() => setSelectedPayment(payment)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <PaymentDetailsDialog payment={payment} />
                    </DialogContent>
                  </Dialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}

// Separate component for payment details dialog
function PaymentDetailsDialog({ payment }: { payment: RecordPayment }) {
  return (
    <>
      <DialogHeader>
        <DialogTitle className="text-lg sm:text-xl">Payment Details</DialogTitle>
      </DialogHeader>
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className="p-3 bg-muted rounded-lg">
            <p className="text-xs sm:text-sm font-medium text-muted-foreground">Student</p>
            <p className="text-base sm:text-lg font-semibold mt-1">{payment.student_name}</p>
          </div>
          <div className="p-3 bg-muted rounded-lg">
            <p className="text-xs sm:text-sm font-medium text-muted-foreground">Fee Amount</p>
            <p className="text-base sm:text-lg font-semibold mt-1">₹{payment.fee_amount}</p>
          </div>
          <div className="p-3 bg-green-50 dark:bg-green-950 rounded-lg">
            <p className="text-xs sm:text-sm font-medium text-green-700 dark:text-green-300">Total Paid</p>
            <p className="text-base sm:text-lg font-semibold text-green-600 dark:text-green-400 mt-1">
              ₹{payment.total_paid}
            </p>
          </div>
          <div className="p-3 bg-muted rounded-lg">
            <p className="text-xs sm:text-sm font-medium text-muted-foreground">Months Covered</p>
            <p className="text-base sm:text-lg font-semibold mt-1">{payment.months}</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-2">
            <Receipt className="h-4 w-4" />
            Transactions ({payment.transactions.length})
          </p>
          <div className="space-y-2">
            {payment.transactions.map((txn, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                <span className="text-xs sm:text-sm flex items-center gap-2">
                  <Calendar className="h-3 w-3 text-muted-foreground" />
                  {formatDate(txn.date)}
                </span>
                <span className="font-semibold text-sm sm:text-base text-green-600">₹{txn.amount}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-3 bg-muted rounded-lg">
          <p className="text-xs sm:text-sm font-medium text-muted-foreground">Cutoff Date</p>
          <p className="text-sm sm:text-base mt-1">{formatDate(payment.record_cutoff_date)}</p>
        </div>

        {payment.note && (
          <div className="p-3 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
            <p className="text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-300">Note</p>
            <p className="text-sm mt-1">{payment.note}</p>
          </div>
        )}
      </div>
    </>
  );
}
