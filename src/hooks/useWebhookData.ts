import { useState, useEffect, useCallback } from 'react';

const WEBHOOK_BASE_URL = import.meta.env.VITE_N8N_WEBHOOK_BASE || 'https://n8n.alberyt.xyz/webhook/6c558a59-83b1-4552-963b-7c5fc71e9185';
const POLLING_INTERVAL = 30000; // 30 seconds

export interface LocationEntry {
  ts: string;
  current: {
    lat: number;
    lon: number;
    alt_m: number;
    battery_pct: number;
    accuracy_m: number;
    ssid: string;
    connection: string;
    since: string;
  };
  breadcrumb: Array<[string, number, number]>;
  confidence: Array<{
    ts: number;
    gps_acc_m: number;
    vert_acc_m: number;
    conn: string;
    battery_pct: number;
  }>;
  placeTimeline: Array<{
    place: string;
    start: string;
    end: string;
    duration: string;
  }>;
  distance_today_m: number;
  distance_yesterday_m: number;
  distance_delta_pct: number;
  time_dist_today: { home: number; alehome: number; outside: number };
  time_dist_yesterday: { home: number; alehome: number; outside: number };
  time_dist_delta_pct: { home: number; alehome: number; outside: number };
}

export interface LocationHistoryEntry {
  stat_date: string;
  distance_m: number;
  home_sec: number;
  alehome_sec: number;
  outside_sec: number;
}

export interface QBitEntry {
  alltime_dl: number;
  alltime_ul: number;
  ratio: number;
  connection_status: 'connected' | 'disconnected';
  free_space_on_disk: number;
  dl_session_data: number;
  dl_session_speed: number;
  up_session_data: number;
  up_session_speed: number;
  num_torrents: number;
}

export interface ServerTrafficEntry {
  ts: string;
  totals: { requests: number; uniqueVisitors: number; bandwidthGB: number };
  dayTrend: Array<{ date: string; hits: number; mbOut: number }>;
  topIps: Array<{ ip: string; hits: number; mbOut: number }>;
}

export interface MusicStatsEntry {
  albums: number;
  artists: number;
  media: number;
  nowPlaying: {
    playing: boolean;
    artist: string;
    title: string;
    last_played: string;
    play_count: number;
  };
}

export interface SystemHealthEntry {
  data: {
    disks: Array<{
      device: string;
      type: 'hdd' | 'nvme';
      health: string;
      temp_c: number;
      hours_on: number;
      reallocated_sectors?: number;
      percentage_used?: number;
      available_spare?: number;
      spare_threshold?: number;
    }>;
    dynamic: {
      uptime_s: number;
      loadavg: number;
      cpu_temp_c: number;
      ip: string;
    };
  };
}

export function useWebhookData<T>(endpoint: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const response = await fetch(`${WEBHOOK_BASE_URL}?q=${endpoint}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result = await response.json();
      setData(result);
      setError(null);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, POLLING_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchData]);

  return { data, loading, error, lastUpdated, refetch: fetchData };
}

export const useLocationData = () => useWebhookData<LocationEntry[]>('location');
export const useLocationHistoryData = () => useWebhookData<LocationHistoryEntry[]>('loc-hist');
export const useQBitData = () => useWebhookData<QBitEntry[]>('qbit');
export const useServerTrafficData = () => useWebhookData<ServerTrafficEntry>('server');
export const useMusicData = () => useWebhookData<MusicStatsEntry>('music');
export const useSystemHealthData = () => useWebhookData<SystemHealthEntry[]>('system');
