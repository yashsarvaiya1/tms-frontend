import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RecordPayment } from '@/models/payment';
import { formatDate } from '@/lib/helpers';
import { Badge } from '@/components/ui/badge';
import { Receipt, Calendar, IndianRupee } from 'lucide-react';

interface RecentPaymentsProps {
  payments: RecordPayment[];
}

export default function RecentPayments({ payments }: RecentPaymentsProps) {
  return (
    <Card>
      <CardHeader className="pb-3 sm:pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg sm:text-xl">Recent Payments</CardTitle>
          <Receipt className="h-5 w-5 text-muted-foreground" />
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground">Latest payment records</p>
      </CardHeader>
      <CardContent>
        {payments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Receipt className="h-12 w-12 text-muted-foreground/50 mb-3" />
            <p className="text-sm text-muted-foreground">No payments recorded yet</p>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            {payments.map((payment) => (
              <div
                key={payment.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 border-b pb-3 sm:pb-4 last:border-0 last:pb-0"
              >
                {/* Student Info - Full width on mobile */}
                <div className="space-y-1 flex-1 min-w-0">
                  <p className="font-medium text-sm sm:text-base truncate">{payment.student_name}</p>
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Receipt className="h-3 w-3" />
                      {payment.transactions.length} transaction{payment.transactions.length > 1 ? 's' : ''}
                    </span>
                    <span className="hidden sm:inline">•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(payment.created_at)}
                    </span>
                  </div>
                </div>

                {/* Payment Amount - Right aligned on desktop, left on mobile */}
                <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2">
                  <div className="flex items-center gap-1 font-semibold text-base sm:text-lg text-green-600">
                    <IndianRupee className="h-4 w-4" />
                    {payment.total_paid}
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {payment.months} month{payment.months > 1 ? 's' : ''}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
