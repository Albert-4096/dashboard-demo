import React from 'react';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: 'connected' | 'disconnected' | 'online' | 'offline' | 'warning' | 'success';
  text?: string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  text,
  className
}) => {
  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'connected':
      case 'online':
      case 'success':
        return 'bg-success/20 text-success border-success/30';
      case 'disconnected':
      case 'offline':
        return 'bg-destructive/20 text-destructive border-destructive/30';
      case 'warning':
        return 'bg-warning/20 text-warning border-warning/30';
      default:
        return 'bg-muted/20 text-muted-foreground border-muted/30';
    }
  };

  return (
    <span className={cn(
      "inline-flex items-center gap-2 px-2 py-1 rounded-full border text-xs font-medium uppercase tracking-wide",
      getStatusStyles(status),
      className
    )}>
      <div className={cn(
        "w-1.5 h-1.5 rounded-full",
        status === 'connected' || status === 'online' || status === 'success' ? 'bg-success' : '',
        status === 'disconnected' || status === 'offline' ? 'bg-destructive' : '',
        status === 'warning' ? 'bg-warning' : ''
      )} />
      {text || status}
    </span>
  );
};