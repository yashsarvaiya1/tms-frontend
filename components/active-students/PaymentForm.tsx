"use client";

import { useForm } from 'react-hook-form';
import { useProcessPayment } from '@/hooks/usePayments';
import { ActiveStudent } from '@/models/activeStudent';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';

interface PaymentFormProps {
  activeStudent: ActiveStudent;
  onSuccess: () => void;
}

interface PaymentFormData {
  transaction_date: string;
  amount: string;
  months: number;
  note: string;
}

export default function PaymentForm({ activeStudent, onSuccess }: PaymentFormProps) {
  const processMutation = useProcessPayment();
  
  const { register, handleSubmit, watch, formState: { errors } } = useForm<PaymentFormData>({
    defaultValues: {
      transaction_date: new Date().toISOString().split('T')[0],
      amount: activeStudent.fee_amount,
      months: 1,
      note: '',
    },
  });

  const months = watch('months');
  const amount = watch('amount');

  const calculateBalance = () => {
    const currentBalance = parseFloat(activeStudent.overall_amount);
    const paymentAmount = parseFloat(amount || '0');
    const additionalMonths = months - 1;
    const feeAmount = parseFloat(activeStudent.fee_amount);
    
    const newBalance = currentBalance + paymentAmount - (additionalMonths * feeAmount);
    return newBalance;
  };

  const onSubmit = (data: PaymentFormData) => {
    processMutation.mutate({
      active_student_id: activeStudent.id,
      transaction_date: data.transaction_date,
      amount: data.amount,
      months: data.months,
      note: data.note || undefined,
    }, { onSuccess });
  };

  const projectedBalance = calculateBalance();

  return (
    <div className="space-y-4">
      <div className="p-4 bg-muted rounded-lg space-y-2">
        <div className="flex justify-between">
          <span className="text-sm font-medium">Student:</span>
          <span className="text-sm">{activeStudent.student_name}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm font-medium">Current Balance:</span>
          <Badge variant={parseFloat(activeStudent.overall_amount) < 0 ? 'destructive' : 'default'}>
            ₹{parseFloat(activeStudent.overall_amount).toFixed(0)}
          </Badge>
        </div>
        <div className="flex justify-between">
          <span className="text-sm font-medium">Fee/Month:</span>
          <span className="text-sm">₹{activeStudent.fee_amount}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="transaction_date">Transaction Date</Label>
          <Input
            id="transaction_date"
            type="date"
            {...register('transaction_date', { required: 'Date is required' })}
          />
          {errors.transaction_date && (
            <p className="text-sm text-destructive">{errors.transaction_date.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="amount">Amount (₹)</Label>
          <Input
            id="amount"
            type="number"
            step="0.01"
            {...register('amount', { required: 'Amount is required' })}
          />
          {errors.amount && (
            <p className="text-sm text-destructive">{errors.amount.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="months">Number of Months</Label>
          <Input
            id="months"
            type="number"
            min="1"
            {...register('months', { 
              required: 'Months is required',
              valueAsNumber: true,
              min: { value: 1, message: 'Minimum 1 month required' }
            })}
          />
          {errors.months && (
            <p className="text-sm text-destructive">{errors.months.message}</p>
          )}
          <p className="text-xs text-muted-foreground">
            For multi-month payment, the due date will be advanced accordingly.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="note">Note (Optional)</Label>
          <Textarea
            id="note"
            placeholder="Add any notes about this payment..."
            className="resize-none"
            rows={3}
            {...register('note')}
          />
        </div>

        <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Projected Balance:</span>
            <Badge variant={projectedBalance < 0 ? 'destructive' : 'default'}>
              ₹{projectedBalance.toFixed(0)}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            After processing this payment
          </p>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button 
            type="submit" 
            disabled={processMutation.isPending}
            className="w-full sm:w-auto"
          >
            {processMutation.isPending ? 'Processing...' : 'Process Payment'}
          </Button>
        </div>
      </form>
    </div>
  );
}
