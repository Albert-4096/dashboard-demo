import React from 'react';
import { Panel } from '@/components/ui/panel';
import { MetricCard } from '@/components/ui/metric-card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, DollarSign, Calendar, Newspaper } from 'lucide-react';

export const PortfolioPanel = () => {
  // Mock data for portfolio
  const mockData = {
    nav: 1247832.45,
    pnl24h: 12847.32,
    pnlPercent24h: 1.04,
    topGainers: [
      { symbol: 'NVDA', change: 8.32, price: 892.14 },
      { symbol: 'TSLA', change: 5.67, price: 248.92 },
      { symbol: 'AMZN', change: 3.21, price: 187.43 }
    ],
    topLosers: [
      { symbol: 'META', change: -2.45, price: 342.18 },
      { symbol: 'GOOG', change: -1.89, price: 154.32 },
      { symbol: 'AAPL', change: -0.92, price: 189.25 }
    ],
    upcomingEarnings: [
      { symbol: 'MSFT', date: '2025-01-25', daysLeft: 7 },
      { symbol: 'GOOGL', date: '2025-01-28', daysLeft: 10 },
      { symbol: 'AMZN', date: '2025-02-01', daysLeft: 14 }
    ],
    news: [
      { title: 'AI Chip Demand Surges as Tech Giants Expand Infrastructure', symbol: 'NVDA', time: '2h ago' },
      { title: 'Electric Vehicle Sales Show Strong Q4 Performance', symbol: 'TSLA', time: '4h ago' },
      { title: 'Cloud Computing Revenue Beats Expectations', symbol: 'AMZN', time: '6h ago' },
      { title: 'Metaverse Investment Strategy Under Review', symbol: 'META', time: '8h ago' },
      { title: 'Search Algorithm Updates Drive User Engagement', symbol: 'GOOG', time: '12h ago' }
    ]
  };

  // Generate 24h P/L sparkline data points
  const generateSparkline = () => {
    const points = 24;
    const baseValue = 0;
    const volatility = 0.5;
    let data = [baseValue];
    
    for (let i = 1; i < points; i++) {
      const change = (Math.random() - 0.5) * volatility;
      data.push(data[i-1] + change);
    }
    
    // Ensure it ends at our target value
    const targetValue = mockData.pnlPercent24h;
    const currentValue = data[data.length - 1];
    const adjustment = targetValue - currentValue;
    data[data.length - 1] = targetValue;
    
    return data;
  };

  const sparklineData = generateSparkline();
  const maxValue = Math.max(...sparklineData);
  const minValue = Math.min(...sparklineData);
  const range = maxValue - minValue || 1;

  // NAV Gauge
  const NavGauge = ({ value }: { value: number }) => {
    const percentage = 75; // Mock percentage for visualization
    
    return (
      <div className="relative w-32 h-32 mx-auto mb-4">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-muted opacity-20"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${percentage * 2.51} 251`}
            className="text-primary"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-lg font-bold font-mono text-primary">
              ${(value / 1000000).toFixed(2)}M
            </div>
            <div className="text-xs text-muted-foreground">NAV</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <Panel title="PORTFOLIO COMMAND" status="warning">
      <div className="text-center mb-4">
        <Badge variant="outline" className="bg-warning/20 text-warning border-warning">
          SIMULATED DATA ONLY
        </Badge>
      </div>

      {/* NAV Gauge */}
      <NavGauge value={mockData.nav} />

      {/* P/L Metrics */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <MetricCard
          title="24h P/L"
          value={`$${mockData.pnl24h.toLocaleString()}`}
          trend={mockData.pnl24h > 0 ? 'up' : 'down'}
          trendValue={`${mockData.pnl24h > 0 ? '+' : ''}${mockData.pnlPercent24h.toFixed(2)}%`}
          icon={mockData.pnl24h > 0 ? TrendingUp : TrendingDown}
          size="sm"
        />
        <MetricCard
          title="Total NAV"
          value={`$${(mockData.nav / 1000000).toFixed(2)}M`}
          icon={DollarSign}
          size="sm"
        />
      </div>

      {/* 24h Sparkline */}
      <div className="mb-4">
        <h3 className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wide">24h P/L Trend</h3>
        <div className="bg-card/40 p-3 rounded-lg">
          <svg className="w-full h-16" viewBox="0 0 100 20">
            <polyline
              points={sparklineData.map((value, index) => {
                const x = (index / (sparklineData.length - 1)) * 100;
                const y = 20 - ((value - minValue) / range) * 20;
                return `${x},${y}`;
              }).join(' ')}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className={mockData.pnl24h > 0 ? 'text-success' : 'text-destructive'}
            />
          </svg>
        </div>
      </div>

      {/* Top Movers */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wide">Top Gainers</h3>
          <div className="space-y-1">
            {mockData.topGainers.map((stock) => (
              <div key={stock.symbol} className="flex items-center justify-between bg-card/40 p-2 rounded">
                <span className="font-mono text-sm">{stock.symbol}</span>
                <div className="text-right">
                  <div className="text-xs text-success">+{stock.change.toFixed(2)}%</div>
                  <div className="text-xs text-muted-foreground">${stock.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wide">Top Losers</h3>
          <div className="space-y-1">
            {mockData.topLosers.map((stock) => (
              <div key={stock.symbol} className="flex items-center justify-between bg-card/40 p-2 rounded">
                <span className="font-mono text-sm">{stock.symbol}</span>
                <div className="text-right">
                  <div className="text-xs text-destructive">{stock.change.toFixed(2)}%</div>
                  <div className="text-xs text-muted-foreground">${stock.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upcoming Earnings */}
      <div className="mb-4">
        <h3 className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wide">Earnings Calendar</h3>
        <div className="space-y-2">
          {mockData.upcomingEarnings.map((earning) => (
            <div key={earning.symbol} className="flex items-center justify-between bg-card/40 p-2 rounded-lg">
              <div className="flex items-center gap-2">
                <Calendar className="h-3 w-3 text-primary" />
                <span className="font-mono text-sm">{earning.symbol}</span>
              </div>
              <div className="text-right">
                <div className="text-xs font-medium">{earning.daysLeft} days</div>
                <div className="text-xs text-muted-foreground">{earning.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* News Feed */}
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wide">Market News</h3>
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {mockData.news.map((item, index) => (
            <div key={index} className="bg-card/40 p-2 rounded-lg">
              <div className="flex items-start gap-2">
                <Newspaper className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-panel-foreground line-clamp-2 leading-tight">
                    {item.title}
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-primary font-mono">{item.symbol}</span>
                    <span className="text-xs text-muted-foreground">{item.time}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
};
