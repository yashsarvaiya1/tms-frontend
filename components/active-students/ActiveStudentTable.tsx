"use client";

import { ActiveStudent } from '@/models/activeStudent';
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
import { Pencil, Trash2, DollarSign, Power, PowerOff, Calendar, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/helpers';

interface ActiveStudentTableProps {
  activeStudents: ActiveStudent[];
  onEdit: (activeStudent: ActiveStudent) => void;
  onDelete: (id: string) => void;
  onPayment: (activeStudent: ActiveStudent) => void;
  onToggleActive: (id: string, currentStatus: boolean) => void;
  onReactivate: (activeStudent: ActiveStudent) => void;
}

export default function ActiveStudentTable({ 
  activeStudents, 
  onEdit, 
  onDelete, 
  onPayment,
  onToggleActive,
  onReactivate
}: ActiveStudentTableProps) {
  const getStatusBadge = (status: string) => {
    return status === 'DUE' 
      ? <Badge variant="destructive">Due</Badge>
      : <Badge className="bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300">Completed</Badge>;
  };

  const getAmountColor = (amount: string) => {
    const numAmount = parseFloat(amount);
    if (numAmount < 0) return 'text-red-600 font-semibold';
    if (numAmount > 0) return 'text-green-600 font-semibold';
    return 'text-gray-600';
  };

  if (activeStudents.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <User className="h-12 w-12 text-muted-foreground/50 mb-3" />
          <p className="text-sm text-muted-foreground">No enrollments found. Enroll your first student!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      {/* Mobile Card View */}
      <div className="md:hidden space-y-3">
        {activeStudents.map((activeStudent) => (
          <Card key={activeStudent.id} className={!activeStudent.is_active ? 'bg-gray-50 dark:bg-gray-900' : ''}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-base truncate">{activeStudent.student_name}</h3>
                    {!activeStudent.is_active && (
                      <Badge variant="outline" className="text-xs bg-orange-50 dark:bg-orange-950">
                        Inactive
                      </Badge>
                    )}
                  </div>
                  {activeStudent.batch_name && (
                    <Badge variant="outline" className="text-xs">
                      {activeStudent.batch_name}
                    </Badge>
                  )}
                  <div className="flex items-center gap-2">
                    {getStatusBadge(activeStudent.fee_status)}
                    {activeStudent.is_active ? (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => onToggleActive(activeStudent.id, activeStudent.is_active)}
                        title="Make Inactive"
                      >
                        <Power className="h-4 w-4 text-green-600" />
                      </Button>
                    ) : (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => onReactivate(activeStudent)}
                        title="Reactivate"
                      >
                        <PowerOff className="h-4 w-4 text-orange-600" />
                      </Button>
                    )}
                  </div>
                </div>
                <div className="flex gap-1">
                  {activeStudent.is_active && (
                    <Button
                      variant="default"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => onPayment(activeStudent)}
                    >
                      <DollarSign className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => onEdit(activeStudent)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => onDelete(activeStudent.id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0 space-y-2">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground">Fee/Month</p>
                  <p className="font-medium">₹{activeStudent.fee_amount}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Balance</p>
                  <p className={getAmountColor(activeStudent.overall_amount)}>
                    ₹{parseFloat(activeStudent.overall_amount).toFixed(0)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>Next due: {formatDate(activeStudent.fee_status_change_date)}</span>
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
              <TableHead>Batch</TableHead>
              <TableHead>Fee Amount</TableHead>
              <TableHead>Balance</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Next Due</TableHead>
              <TableHead>Active</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activeStudents.map((activeStudent) => (
              <TableRow key={activeStudent.id} className={!activeStudent.is_active ? 'bg-gray-50 dark:bg-gray-900' : ''}>
                <TableCell className="font-medium">
                  {activeStudent.student_name}
                  {!activeStudent.is_active && (
                    <Badge variant="outline" className="ml-2 text-xs bg-orange-50 dark:bg-orange-950">
                      Inactive
                    </Badge>
                  )}
                </TableCell>
                <TableCell>
                  {activeStudent.batch_name ? (
                    <Badge variant="outline" className="text-xs">
                      {activeStudent.batch_name}
                    </Badge>
                  ) : (
                    <span className="text-muted-foreground text-sm">—</span>
                  )}
                </TableCell>
                <TableCell>₹{activeStudent.fee_amount}</TableCell>
                <TableCell className={getAmountColor(activeStudent.overall_amount)}>
                  ₹{parseFloat(activeStudent.overall_amount).toFixed(0)}
                </TableCell>
                <TableCell>{getStatusBadge(activeStudent.fee_status)}</TableCell>
                <TableCell className="text-sm">{formatDate(activeStudent.fee_status_change_date)}</TableCell>
                <TableCell>
                  {activeStudent.is_active ? (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onToggleActive(activeStudent.id, activeStudent.is_active)}
                      title="Make Inactive"
                    >
                      <Power className="h-4 w-4 text-green-600" />
                    </Button>
                  ) : (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onReactivate(activeStudent)}
                      title="Reactivate Student"
                      className="hover:bg-orange-50 dark:hover:bg-orange-950"
                    >
                      <PowerOff className="h-4 w-4 text-orange-600" />
                    </Button>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    {activeStudent.is_active && (
                      <Button
                        variant="default"
                        size="icon"
                        onClick={() => onPayment(activeStudent)}
                        title="Process Payment"
                      >
                        <DollarSign className="h-4 w-4" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(activeStudent)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete(activeStudent.id)}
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
    </>
  );
}
