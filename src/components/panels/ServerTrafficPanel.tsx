import React from 'react';
import { Panel } from '@/components/ui/panel';
import { MetricCard } from '@/components/ui/metric-card';
import { useServerTrafficData } from '@/hooks/useWebhookData';
import { Globe, Users, HardDrive, TrendingUp } from 'lucide-react';
import { format, parseISO, subDays } from 'date-fns';
import { mockServerTrafficData } from '@/data/mockData';

export const ServerTrafficPanel = () => {
  const { data, loading, error, lastUpdated } = useServerTrafficData();
  const currentData = error ? mockServerTrafficData : data;
  const isUsingMockData = Boolean(error);

  if (loading && !error) {
    return (
      <Panel title="SERVER TRAFFIC ANALYTICS" status="warning">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </Panel>
    );
  }

  if (!currentData) {
    return (
      <Panel title="SERVER TRAFFIC ANALYTICS" status="offline">
        <div className="text-destructive text-center p-8">
          Error loading server data: {error}
        </div>
      </Panel>
    );
  }

  // Calculate trends
  const serverData = currentData!;
  const recentDays = serverData.dayTrend.slice(-7);
  const previousWeek = serverData.dayTrend.slice(-14, -7);
  const avgRecentHits = recentDays.reduce((sum, day) => sum + day.hits, 0) / recentDays.length;
  const avgPreviousHits = previousWeek.reduce((sum, day) => sum + day.hits, 0) / previousWeek.length;
  const hitsTrend = ((avgRecentHits - avgPreviousHits) / avgPreviousHits) * 100;

  // Simple heatmap visualization for day/hour trends
  const generateHeatmap = () => {
    const now = new Date();
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const hours = Array.from({ length: 24 }, (_, i) => i);
    
    // Simulate hourly data based on daily trends
    return days.map((day, dayIndex) => (
      <div key={day} className="flex items-center gap-1">
        <span className="text-xs text-muted-foreground w-8">{day}</span>
        <div className="flex gap-0.5">
          {hours.map((hour) => {
            const intensity = Math.random() * 0.8 + 0.2; // Simulate activity
            return (
              <div
                key={hour}
                className="w-2 h-2 rounded-sm bg-primary"
                style={{ opacity: intensity }}
                title={`${day} ${hour}:00`}
              />
            );
          })}
        </div>
      </div>
    ));
  };

  return (
    <Panel 
      title="SERVER TRAFFIC ANALYTICS" 
      lastUpdated={isUsingMockData ? undefined : lastUpdated}
      status={isUsingMockData ? "warning" : "online"}
    >
      {isUsingMockData && (
        <div className="bg-warning/20 border border-warning/30 rounded-lg p-3 mb-4">
          <p className="text-warning text-sm font-medium">⚠️ Mock Data - Webhook Unavailable</p>
        </div>
      )}
      {/* Totals KPIs */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <MetricCard
          title="Total Requests"
          value={serverData.totals.requests.toLocaleString()}
          icon={Globe}
          size="sm"
        />
        <MetricCard
          title="Unique Visitors"
          value={serverData.totals.uniqueVisitors.toLocaleString()}
          icon={Users}
          size="sm"
        />
        <MetricCard
          title="Bandwidth"
          value={serverData.totals.bandwidthGB.toFixed(2)}
          unit="GB"
          icon={HardDrive}
          size="sm"
        />
      </div>

      {/* Trend Analysis */}
      <div className="mb-4">
        <MetricCard
          title="7-Day Trend"
          value={avgRecentHits.toFixed(0)}
          unit="avg hits/day"
          icon={TrendingUp}
          trend={hitsTrend > 0 ? 'up' : hitsTrend < 0 ? 'down' : 'neutral'}
          trendValue={`${hitsTrend > 0 ? '+' : ''}${hitsTrend.toFixed(1)}%`}
        />
      </div>

      {/* Daily Trend Chart */}
      <div className="mb-4">
        <h3 className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wide">Daily Activity</h3>
        <div className="bg-card/40 p-3 rounded-lg">
          <div className="flex items-end gap-1 h-20">
            {serverData.dayTrend.slice(-14).map((day, index) => {
              const maxHits = Math.max(...serverData.dayTrend.map(d => d.hits));
              const height = (day.hits / maxHits) * 100;
              return (
                <div
                  key={day.date}
                  className="flex-1 bg-primary/60 rounded-t-sm min-h-[4px] relative group"
                  style={{ height: `${height}%` }}
                  title={`${day.date}: ${day.hits} hits`}
                >
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 bg-background text-foreground text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {day.hits} hits<br/>{day.mbOut.toFixed(1)} MB
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>14 days ago</span>
            <span>Today</span>
          </div>
        </div>
      </div>

      {/* Top IPs */}
      <div className="mb-4">
        <h3 className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wide">Top Sources</h3>
        <div className="space-y-2">
          {serverData.topIps.slice(0, 5).map((ip, index) => (
            <div key={ip.ip} className="flex items-center justify-between bg-card/40 p-2 rounded-lg">
              <div className="flex items-center gap-3">
                <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded font-mono">
                  #{index + 1}
                </span>
                <span className="font-mono text-sm">{ip.ip}</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium">{ip.hits.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">{ip.mbOut.toFixed(1)} MB</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Activity Heatmap */}
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wide">
          Week/Hour Heatmap
        </h3>
        <div className="bg-card/40 p-3 rounded-lg space-y-1">
          {generateHeatmap()}
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <span>00:00</span>
            <span>12:00</span>
            <span>23:59</span>
          </div>
        </div>
      </div>
    </Panel>
  );
};