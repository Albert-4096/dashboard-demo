import React, { useRef, useEffect } from 'react';
import { Panel } from '@/components/ui/panel';
import { MetricCard } from '@/components/ui/metric-card';
import { Badge } from '@/components/ui/badge';
import { useLocationData } from '@/hooks/useWebhookData';
import { mockLocationData } from '@/data/mockData';
import { MapPin, Battery, TrendingUp, TrendingDown, Minus, Home, Trees } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

export const LocationPanel = () => {
  const { data, loading, error, lastUpdated } = useLocationData();
  const currentData = error ? mockLocationData : data;
  const isUsingMockData = Boolean(error);
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const [isOpen, setIsOpen] = React.useState(false);

  const locationData = currentData?.[0];

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current || !locationData) return;

    const apiKey = import.meta.env.VITE_MAPTILER_KEY;

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: `https://api.maptiler.com/maps/dataviz-dark/style.json?key=${apiKey}`,
      center: [locationData.current.lon, locationData.current.lat],
      zoom: 14
    });

    // Add current location marker
    new maplibregl.Marker({ color: '#10B981' })
      .setLngLat([locationData.current.lon, locationData.current.lat])
      .addTo(map.current);

    // Add breadcrumb trail
    if (locationData.breadcrumb.length > 1) {
      const coordinates = locationData.breadcrumb.map(([_, lat, lon]) => [lon, lat]);
      
      map.current.on('load', () => {
        map.current?.addSource('trail', {
          type: 'geojson',
          data: {
            type: 'Feature',
            properties: {},
            geometry: {
              type: 'LineString',
              coordinates: coordinates
            }
          }
        });

        map.current?.addLayer({
          id: 'trail',
          type: 'line',
          source: 'trail',
          layout: {
            'line-join': 'round',
            'line-cap': 'round'
          },
          paint: {
            'line-color': '#7C3AED',
            'line-width': 3,
            'line-opacity': 0.7
          }
        });
      });
    }

    return () => {
      map.current?.remove();
    };
  }, [locationData]);

  if (loading) {
    return (
      <Panel title="LOCATION INTELLIGENCE" status="warning">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </Panel>
    );
  }

  if (!locationData) {
    return (
      <Panel title="LOCATION INTELLIGENCE" status="offline">
        <div className="text-destructive text-center p-8">
          Location data unavailable
        </div>
      </Panel>
    );
  }

  const getTrendIcon = (delta: number) => {
    if (delta > 0) return TrendingUp;
    if (delta < 0) return TrendingDown;
    return Minus;
  };

  const getTrendType = (delta: number): 'up' | 'down' | 'neutral' => {
    if (delta > 0) return 'up';
    if (delta < 0) return 'down';
    return 'neutral';
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const getPlaceIcon = (place: string) => {
    if (place.toLowerCase().includes('home')) return Home;
    if (place.toLowerCase().includes('ale')) return Home;
    return Trees;
  };

  return (
    <Panel 
      title="LOCATION INTELLIGENCE" 
      lastUpdated={isUsingMockData ? undefined : lastUpdated}
      status={isUsingMockData ? "warning" : "online"}
    >
      {isUsingMockData && (
        <div className="bg-warning/20 border border-warning/30 rounded-lg p-3 mb-4">
          <p className="text-warning text-sm font-medium">⚠️ Mock Data - Webhook Unavailable</p>
        </div>
      )}
      
      {/* Map */}
      <div className="mb-4">
        <div 
          ref={mapContainer} 
          className="h-64 w-full rounded-lg bg-card border border-card-border"
        />
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        <MetricCard
          title="Today Distance"
          value={(locationData.distance_today_m / 1000).toFixed(1)}
          unit="km"
          icon={MapPin}
          size="sm"
        />
        <MetricCard
          title="Yesterday"
          value={(locationData.distance_yesterday_m / 1000).toFixed(1)}
          unit="km"
          size="sm"
        />
        <MetricCard
          title="Δ Distance"
          value={Math.abs(locationData.distance_delta_pct).toFixed(1)}
          unit="%"
        />
        <MetricCard
          title="Battery"
          value={locationData.current.battery_pct}
          unit="%"
          icon={Battery}
          size="sm"
        />
      </div>

      {/* Device Status */}
      <div className="flex flex-wrap gap-2 mb-4">
        <Badge variant="outline" className="bg-primary/10 border-primary text-primary">
          {locationData.current.connection}
        </Badge>
        <Badge variant="outline" className="bg-muted/10">
          {locationData.current.ssid}
        </Badge>
        <Badge variant="outline" className="bg-muted/10">
          ±{locationData.current.accuracy_m}m accuracy
        </Badge>
      </div>

      {/* Time Distribution */}
      <div className="mb-4">
        <h3 className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wide">Time Distribution</h3>
        <div className="grid grid-cols-3 gap-2">
          <MetricCard
            title="Home"
            value={formatDuration(locationData.time_dist_today.home)}
            trend={getTrendType(locationData.time_dist_delta_pct.home)}
            trendValue={`${locationData.time_dist_delta_pct.home > 0 ? '+' : ''}${locationData.time_dist_delta_pct.home.toFixed(1)}%`}
            size="sm"
          />
          <MetricCard
            title="Office"
            value={formatDuration(locationData.time_dist_today.office)}
            trend={getTrendType(locationData.time_dist_delta_pct.office)}
            trendValue={`${locationData.time_dist_delta_pct.office > 0 ? '+' : ''}${locationData.time_dist_delta_pct.office.toFixed(1)}%`}
            size="sm"
          />
          <MetricCard
            title="Outside"
            value={formatDuration(locationData.time_dist_today.outside)}
            trend={getTrendType(locationData.time_dist_delta_pct.outside)}
            trendValue={`${locationData.time_dist_delta_pct.outside > 0 ? '+' : ''}${locationData.time_dist_delta_pct.outside.toFixed(1)}%`}
            size="sm"
          />
        </div>
      </div>

      {/* Place Timeline */}
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <Button variant="outline" className="w-full justify-between">
            Place Timeline ({locationData.placeTimeline.length} entries)
            <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="mt-2">
          <div className="space-y-2">
            {locationData.placeTimeline.slice(0, 5).map((entry, index) => {
              const PlaceIcon = getPlaceIcon(entry.place);
              return (
                <div key={index} className="flex items-center gap-3 p-2 bg-card/40 rounded-lg">
                  <PlaceIcon className="h-4 w-4 text-primary" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm">{entry.place}</span>
                      <span className="text-xs text-muted-foreground">{entry.duration}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(entry.start).toLocaleTimeString()} - {new Date(entry.end).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </Panel>
  );
};
