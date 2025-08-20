import React from 'react';
import { Panel } from '@/components/ui/panel';
import { MetricCard } from '@/components/ui/metric-card';
import { useSystemHealthData } from '@/hooks/useWebhookData';
import { HardDrive, Cpu, Clock, Globe, Thermometer, Activity } from 'lucide-react';
import { mockSystemHealthData } from '@/data/mockData';

export const SystemPanel = () => {
  const { data, loading, error, lastUpdated } = useSystemHealthData();
  const currentData = error ? mockSystemHealthData : data;
  const isUsingMockData = Boolean(error);

  if (loading && !error) {
    return (
      <Panel title="SYSTEM HEALTH MONITOR" status="warning">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </Panel>
    );
  }

  if (!currentData || !currentData[0]) {
    return (
      <Panel title="SYSTEM HEALTH MONITOR" status="offline">
        <div className="text-destructive text-center p-8">
          System data unavailable
        </div>
      </Panel>
    );
  }

  const systemData = currentData[0].data;

  const formatUptime = (seconds: number) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (days > 0) {
      return `${days}d ${hours}h ${minutes}m`;
    } else if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else {
      return `${minutes}m`;
    }
  };

  // CPU Temperature Gauge
  const TempGauge = ({ temp, label, max = 120 }: { temp: number; label: string; max?: number }) => {
    const percentage = (temp / max) * 100;
    const getColor = (temp: number) => {
      if (temp >= 80) return 'text-destructive';
      if (temp >= 60) return 'text-warning';
      return 'text-success';
    };

    return (
      <div className="relative w-24 h-24">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="35"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            className="text-muted opacity-20"
          />
          <circle
            cx="50"
            cy="50"
            r="35"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${percentage * 2.2} 220`}
            className={getColor(temp)}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className={`text-sm font-bold font-mono ${getColor(temp)}`}>
              {temp}°C
            </div>
            <div className="text-xs text-muted-foreground">{label}</div>
          </div>
        </div>
      </div>
    );
  };

  // Load Average Gauge
  const LoadGauge = ({ load }: { load: number }) => {
    const percentage = Math.min((load / 4) * 100, 100); // Assume 4-core system
    const getColor = (load: number) => {
      if (load >= 3) return 'text-destructive';
      if (load >= 2) return 'text-warning';
      return 'text-success';
    };

    return (
      <div className="relative w-24 h-24">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="35"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            className="text-muted opacity-20"
          />
          <circle
            cx="50"
            cy="50"
            r="35"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${percentage * 2.2} 220`}
            className={getColor(load)}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className={`text-sm font-bold font-mono ${getColor(load)}`}>
              {load.toFixed(2)}
            </div>
            <div className="text-xs text-muted-foreground">LOAD</div>
          </div>
        </div>
      </div>
    );
  };

  const getHealthStatus = (health: string) => {
    const normalizedHealth = health.toLowerCase();
    if (normalizedHealth.includes('pass') || normalizedHealth === 'ok') return 'success';
    if (normalizedHealth.includes('warn')) return 'warning';
    return 'offline';
  };

  return (
    <Panel title="SYSTEM HEALTH MONITOR" lastUpdated={isUsingMockData ? undefined : lastUpdated} status={isUsingMockData ? 'warning' : 'online'}>
      {isUsingMockData && (
        <div className="bg-warning/20 border border-warning/30 rounded-lg p-3 mb-4">
          <p className="text-warning text-sm font-medium">⚠️ Mock Data - Webhook Unavailable</p>
        </div>
      )}
      {/* System Overview Cards */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* Uptime - Horizontal Card */}
        <div className="col-span-2 bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/30 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <Clock className="h-8 w-8 text-primary" />
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wide">System Uptime</div>
              <div className="text-2xl font-bold font-mono text-primary">
                {formatUptime(systemData.dynamic.uptime_s)}
              </div>
            </div>
          </div>
        </div>

        {/* Public IP - Horizontal Card */}
        <div className="col-span-2 bg-card/60 border border-card-border rounded-xl p-4">
          <div className="flex items-center gap-3">
            <Globe className="h-8 w-8 text-accent" />
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wide">Public IP Address</div>
              <div className="text-xl font-bold font-mono text-card-foreground">
                {systemData.dynamic.ip}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gauges */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-card/40 p-4 rounded-xl text-center">
          <TempGauge temp={systemData.dynamic.cpu_temp_c} label="CPU" />
        </div>
        <div className="bg-card/40 p-4 rounded-xl text-center">
          <LoadGauge load={systemData.dynamic.loadavg} />
        </div>
      </div>

      {/* Disk Health */}
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wide">Storage Devices</h3>
        <div className="space-y-3">
          {systemData.disks.map((disk, index) => (
            <div key={disk.device} className="bg-card/40 border border-card-border rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <HardDrive className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-mono text-sm font-medium">{disk.device}</div>
                    <div className="text-xs text-muted-foreground uppercase">
                      {disk.type} • {disk.health}
                    </div>
                  </div>
                </div>
                <div className={`w-3 h-3 rounded-full ${
                  getHealthStatus(disk.health) === 'success' ? 'bg-success' :
                  getHealthStatus(disk.health) === 'warning' ? 'bg-warning' : 'bg-destructive'
                }`} />
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="bg-background/10 rounded-lg p-2">
                  <div className="flex items-center gap-1 mb-1">
                    <Thermometer className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Temp</span>
                  </div>
                  <div className="font-mono text-sm">{disk.temp_c}°C</div>
                </div>

                <div className="bg-background/10 rounded-lg p-2">
                  <div className="flex items-center gap-1 mb-1">
                    <Clock className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Hours</span>
                  </div>
                  <div className="font-mono text-sm">{disk.hours_on.toLocaleString()}</div>
                </div>

                {disk.type === 'hdd' && disk.reallocated_sectors !== undefined && (
                  <div className="bg-background/10 rounded-lg p-2">
                    <div className="text-xs text-muted-foreground mb-1">Reallocated</div>
                    <div className="font-mono text-sm">{disk.reallocated_sectors}</div>
                  </div>
                )}

                {disk.type === 'nvme' && (
                  <>
                    <div className="bg-background/10 rounded-lg p-2">
                      <div className="text-xs text-muted-foreground mb-1">Used</div>
                      <div className="font-mono text-sm">{disk.percentage_used}%</div>
                    </div>
                    <div className="bg-background/10 rounded-lg p-2">
                      <div className="text-xs text-muted-foreground mb-1">Spare</div>
                      <div className="font-mono text-sm">{disk.available_spare}%</div>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
};