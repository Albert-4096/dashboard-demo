import React from 'react';
import { Panel } from '@/components/ui/panel';
import { MetricCard } from '@/components/ui/metric-card';
import { useMusicData } from '@/hooks/useWebhookData';
import { Music, Disc, Users, Library, Play, Pause } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { mockMusicData } from '@/data/mockData';

export const MusicPanel = () => {
  const { data, loading, error, lastUpdated } = useMusicData();
  const currentData = error ? mockMusicData : data;
  const isUsingMockData = Boolean(error);

  if (loading && !error) {
    return (
      <Panel title="MUSIC OPERATIONS" status="warning">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </Panel>
    );
  }

  if (!currentData) {
    return (
      <Panel title="MUSIC OPERATIONS" status="offline">
        <div className="text-destructive text-center p-8">
          Music data unavailable
        </div>
      </Panel>
    );
  }

  const isPlaying = currentData.nowPlaying.playing;

  return (
    <Panel title="MUSIC OPERATIONS" lastUpdated={isUsingMockData ? undefined : lastUpdated} status={isUsingMockData ? 'warning' : (isPlaying ? 'online' : 'warning')}>
      {isUsingMockData && (
        <div className="bg-warning/20 border border-warning/30 rounded-lg p-3 mb-4">
          <p className="text-warning text-sm font-medium">⚠️ Mock Data - Webhook Unavailable</p>
        </div>
      )}
      {/* Now Playing Section */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wide">Now Playing</h3>
        
        {isPlaying ? (
          <div className="bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/30 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="relative">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center border border-primary/30">
                  <Music className="h-6 w-6 text-primary" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full flex items-center justify-center">
                  <Play className="h-2 w-2 text-background" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-primary truncate">
                  {currentData.nowPlaying.title}
                </div>
                <div className="text-sm text-muted-foreground truncate">
                  by {currentData.nowPlaying.artist}
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-background/10 rounded-lg p-2">
                <div className="text-muted-foreground">Play Count</div>
                <div className="font-mono text-primary">{currentData.nowPlaying.play_count}</div>
              </div>
              <div className="bg-background/10 rounded-lg p-2">
                <div className="text-muted-foreground">Last Played</div>
                <div className="font-mono text-primary">
                  {formatDistanceToNow(new Date(currentData.nowPlaying.last_played), { addSuffix: true })}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-muted/20 border border-muted/30 rounded-xl p-6 text-center">
            <div className="w-16 h-16 bg-muted/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Pause className="h-8 w-8 text-muted-foreground" />
            </div>
            <div className="text-muted-foreground">Nothing playing at the moment</div>
            {data.nowPlaying.last_played && (
              <div className="text-xs text-muted-foreground mt-2">
                Last: {currentData.nowPlaying.title} by {currentData.nowPlaying.artist}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Library Stats */}
      <div className="grid grid-cols-3 gap-3">
        <MetricCard
          title="Albums"
          value={currentData.albums.toLocaleString()}
          icon={Disc}
          size="sm"
        />
        <MetricCard
          title="Artists"
          value={currentData.artists.toLocaleString()}
          icon={Users}
          size="sm"
        />
        <MetricCard
          title="Total Songs"
          value={currentData.media.toLocaleString()}
          icon={Library}
          size="sm"
        />
      </div>

      {/* Additional Stats */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="bg-card/40 p-3 rounded-lg">
          <div className="text-xs text-muted-foreground mb-1">Avg Songs/Album</div>
          <div className="text-lg font-mono text-card-foreground">
            {(currentData.media / currentData.albums).toFixed(1)}
          </div>
        </div>
        <div className="bg-card/40 p-3 rounded-lg">
          <div className="text-xs text-muted-foreground mb-1">Avg Albums/Artist</div>
          <div className="text-lg font-mono text-card-foreground">
            {(currentData.albums / currentData.artists).toFixed(1)}
          </div>
        </div>
      </div>
    </Panel>
  );
};