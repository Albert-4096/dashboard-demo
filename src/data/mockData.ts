export const mockLocationData = [
  {
    ts: new Date().toISOString(),
    current: {
      lat: 40.7128,
      lon: -74.0060,
      alt_m: 10,
      battery_pct: 75,
      accuracy_m: 5,
      ssid: "HOME_WIFI_MOCK",
      connection: "wifi",
      since: new Date(Date.now() - 3600000).toISOString()
    },
    breadcrumb: [
      [new Date(Date.now() - 7200000).toISOString(), 40.7120, -74.0055],
      [new Date(Date.now() - 3600000).toISOString(), 40.7125, -74.0058],
      [new Date().toISOString(), 40.7128, -74.0060]
    ] as Array<[string, number, number]>,
    confidence: [
      {
        ts: Date.now() - 3600000,
        gps_acc_m: 5,
        vert_acc_m: 8,
        conn: "wifi",
        battery_pct: 78
      }
    ],
    placeTimeline: [
      {
        place: "home",
        start: new Date(Date.now() - 7200000).toISOString(),
        end: new Date(Date.now() - 3600000).toISOString(),
        duration: "1h 0m"
      },
      {
        place: "outside",
        start: new Date(Date.now() - 3600000).toISOString(),
        end: new Date(Date.now() - 1800000).toISOString(),
        duration: "30m"
      },
      {
        place: "office",
        start: new Date(Date.now() - 1800000).toISOString(),
        end: new Date().toISOString(),
        duration: "30m"
      }
    ],
    distance_today_m: 5420,
    distance_yesterday_m: 8200,
    distance_delta_pct: -33.9,
    time_dist_today: { home: 28800, office: 14400, outside: 7200 },
    time_dist_yesterday: { home: 32400, office: 10800, outside: 7200 },
    time_dist_delta_pct: { home: -11.1, office: 33.3, outside: 0 }
  }
];

export const mockLocationHistoryData = Array.from({ length: 30 }, (_, i) => ({
  stat_date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString(),
  distance_m: Math.floor(Math.random() * 15000) + 2000,
  home_sec: Math.floor(Math.random() * 40000) + 20000,
  office_sec: Math.floor(Math.random() * 20000) + 10000,
  outside_sec: Math.floor(Math.random() * 15000) + 5000
}));

export const mockQBitData = [
  {
    alltime_dl: 5.2e12,
    alltime_ul: 2.1e12,
    ratio: 2.47,
    connection_status: "connected" as const,
    free_space_on_disk: 8.5e11,
    dl_session_data: 1.2e9,
    dl_session_speed: 15728640,
    up_session_data: 5.8e8,
    up_session_speed: 2097152,
    num_torrents: 12
  }
];

export const mockServerTrafficData = {
  ts: new Date().toISOString(),
  totals: {
    requests: 84672,
    uniqueVisitors: 12847,
    bandwidthGB: 245.7
  },
  dayTrend: Array.from({ length: 14 }, (_, i) => ({
    date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split('T')[0].replace(/-/g, ''),
    hits: Math.floor(Math.random() * 8000) + 2000,
    mbOut: Math.floor(Math.random() * 500) + 100
  })),
  topIps: [
    { ip: "192.168.1.100", hits: 2847, mbOut: 45.2 },
    { ip: "10.0.0.15", hits: 1923, mbOut: 32.8 },
    { ip: "172.16.0.5", hits: 1456, mbOut: 28.1 },
    { ip: "203.0.113.10", hits: 1201, mbOut: 19.7 },
    { ip: "198.51.100.25", hits: 987, mbOut: 15.3 }
  ]
};

export const mockMusicData = {
  albums: 1247,
  artists: 542,
  media: 12847,
  nowPlaying: {
    playing: true,
    artist: "Daft Punk",
    title: "One More Time",
    last_played: new Date(Date.now() - 300000).toISOString(),
    play_count: 87
  }
};

export const mockSystemHealthData = [
  {
    data: {
      disks: [
        {
          device: "/dev/sda",
          type: "hdd" as const,
          health: "PASSED",
          temp_c: 35,
          hours_on: 22879,
          reallocated_sectors: 0
        },
        {
          device: "/dev/nvme0n1",
          type: "nvme" as const,
          health: "OK",
          temp_c: 49,
          hours_on: 8592,
          percentage_used: 4,
          available_spare: 100,
          spare_threshold: 10
        }
      ],
      dynamic: {
        uptime_s: 973565,
        loadavg: 1.36,
        cpu_temp_c: 56,
        ip: "78.105.65.14"
      }
    }
  }
];
