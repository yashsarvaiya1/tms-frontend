import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  variant?: 'default' | 'success' | 'warning' | 'destructive';
}

export default function StatsCard({ title, value, icon: Icon, description, variant = 'default' }: StatsCardProps) {
  const variantClasses = {
    default: 'text-blue-600 dark:text-blue-400',
    success: 'text-green-600 dark:text-green-400',
    warning: 'text-orange-600 dark:text-orange-400',
    destructive: 'text-red-600 dark:text-red-400',
  };

  const bgClasses = {
    default: 'bg-blue-50 dark:bg-blue-950',
    success: 'bg-green-50 dark:bg-green-950',
    warning: 'bg-orange-50 dark:bg-orange-950',
    destructive: 'bg-red-50 dark:bg-red-950',
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 sm:pb-3">
        <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground truncate pr-2">
          {title}
        </CardTitle>
        <div className={cn('rounded-full p-1.5 sm:p-2', bgClasses[variant])}>
          <Icon className={cn('h-4 w-4 sm:h-5 sm:w-5', variantClasses[variant])} />
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="text-xl sm:text-2xl font-bold truncate">{value}</div>
        {description && (
          <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}
