import React from 'react';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

interface PanelProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  lastUpdated?: Date | null;
  status?: 'online' | 'offline' | 'warning';
}

export const Panel: React.FC<PanelProps> = ({
  title,
  children,
  className,
  lastUpdated,
  status = 'online'
}) => {
  return (
    <div className={cn(
      "bg-glass backdrop-blur-sm border border-panel-border rounded-2xl p-4",
      "shadow-lg hover:shadow-xl transition-all duration-300",
      "bg-panel/80 backdrop-blur-md",
      className
    )}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-panel-foreground tracking-wide">
            {title}
          </h2>
          <div className={cn(
            "w-2 h-2 rounded-full animate-pulse",
            status === 'online' && "bg-status-online",
            status === 'offline' && "bg-status-offline", 
            status === 'warning' && "bg-status-warning"
          )} />
        </div>
        {lastUpdated && (
          <span className="text-xs font-mono text-muted-foreground">
            Last updated: {formatDistanceToNow(lastUpdated, { addSuffix: true })}
          </span>
        )}
      </div>
      {children}
    </div>
  );
};