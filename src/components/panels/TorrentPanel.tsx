import React from 'react';
import { Panel } from '@/components/ui/panel';
import { MetricCard } from '@/components/ui/metric-card';
import { StatusBadge } from '@/components/ui/status-badge';
import { Progress } from '@/components/ui/progress';
import { useQBitData } from '@/hooks/useWebhookData';
import { mockQBitData } from '@/data/mockData';
import { Download, Upload, HardDrive, FileText } from 'lucide-react';

export const TorrentPanel = () => {
  const { data, loading, error, lastUpdated } = useQBitData();
  const currentData = error ? mockQBitData : data;
  const isUsingMockData = Boolean(error);

  if (loading && !error) {
    return (
      <Panel title="TORRENT INTELLIGENCE" lastUpdated={lastUpdated}>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </Panel>
    );
  }

  if (!currentData || !currentData[0]) {
    return (
      <Panel title="TORRENT INTELLIGENCE" lastUpdated={lastUpdated} status="offline">
        <div className="text-center py-8 text-muted-foreground">
          <Download className="mx-auto h-12 w-12 mb-4 opacity-50" />
          <p>Torrent data unavailable</p>
        </div>
      </Panel>
    );
  }

  const torrentData = currentData[0];

  const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  const formatSpeed = (bytesPerSecond: number) => {
    return formatBytes(bytesPerSecond) + '/s';
  };

  const totalDiskSpace = 2000000000000;
  const usedSpace = totalDiskSpace - torrentData.free_space_on_disk;
  const diskUsagePercent = (usedSpace / totalDiskSpace) * 100;

  const RatioGauge = ({ ratio }: { ratio: number }) => {
    const percentage = Math.min(ratio * 20, 100);
    const getColor = (ratio: number) => {
      if (ratio >= 2.0) return 'text-success';
      if (ratio >= 1.0) return 'text-warning';
      return 'text-destructive';
    };

    return (
      <div className="relative w-32 h-32 mx-auto mb-4">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="8" className="text-muted opacity-20" />
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${percentage * 2.51} 251`} className={getColor(ratio)} />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className={`text-2xl font-bold font-mono ${getColor(ratio)}`}>{ratio.toFixed(2)}</div>
            <div className="text-xs text-muted-foreground">RATIO</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <Panel 
      title="TORRENT INTELLIGENCE" 
      lastUpdated={lastUpdated}
      status={isUsingMockData ? "warning" : (torrentData.connection_status === 'connected' ? 'online' : 'offline')}
    >
      <div className="space-y-6">
        {isUsingMockData && (
          <div className="bg-warning/20 border border-warning/30 rounded-lg p-3 mb-4">
            <p className="text-warning text-sm font-medium">⚠️ Mock Data - Webhook Unavailable</p>
          </div>
        )}
        
        <RatioGauge ratio={torrentData.ratio} />
        
        <div className="flex justify-center">
          <StatusBadge status={torrentData.connection_status} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <MetricCard title="All-time DL" value={formatBytes(torrentData.alltime_dl)} icon={Download} size="sm" />
          <MetricCard title="All-time UL" value={formatBytes(torrentData.alltime_ul)} icon={Upload} size="sm" />
          <MetricCard title="Torrents" value={torrentData.num_torrents.toString()} icon={FileText} size="sm" />
          <MetricCard title="Free Space" value={formatBytes(torrentData.free_space_on_disk)} icon={HardDrive} size="sm" />
        </div>

        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wide">Session Activity</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-card/40 p-3 rounded-lg">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">DOWNLOAD</span>
                <Download className="h-3 w-3 text-success" />
              </div>
              <div className="text-sm font-mono text-success">{formatSpeed(torrentData.dl_session_speed)}</div>
              <div className="text-xs text-muted-foreground">{formatBytes(torrentData.dl_session_data)} total</div>
            </div>
            <div className="bg-card/40 p-3 rounded-lg">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">UPLOAD</span>
                <Upload className="h-3 w-3 text-primary" />
              </div>
              <div className="text-sm font-mono text-primary">{formatSpeed(torrentData.up_session_speed)}</div>
              <div className="text-xs text-muted-foreground">{formatBytes(torrentData.up_session_data)} total</div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wide">Disk Usage</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Used Space</span>
              <span className="font-mono">{diskUsagePercent.toFixed(1)}%</span>
            </div>
            <Progress value={diskUsagePercent} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{formatBytes(usedSpace)} used</span>
              <span>{formatBytes(torrentData.free_space_on_disk)} free</span>
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
};