import React from 'react';
import { LocationPanel } from './panels/LocationPanel';
import { TorrentPanel } from './panels/TorrentPanel';
import { ServerTrafficPanel } from './panels/ServerTrafficPanel';
import { PortfolioPanel } from './panels/PortfolioPanel';
import { MusicPanel } from './panels/MusicPanel';
import { SystemPanel } from './panels/SystemPanel';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background text-foreground p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">
            SECURE OPERATIONS CENTER
          </h1>
          <p className="text-muted-foreground font-mono text-sm">
            CLASSIFIED // SOC DASHBOARD // REAL-TIME INTELLIGENCE
          </p>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <LocationPanel />
          <TorrentPanel />
          <ServerTrafficPanel />
          <PortfolioPanel />
          <MusicPanel />
          <SystemPanel />
        </div>

        <footer className="mt-8 text-center text-sm text-muted-foreground">
          Made by <a href="https://alberyt.xyz/" className="inline-block py-3 text-foreground underline underline-offset-4">Albert Gabor</a>
        </footer>
      </div>
    </div>
  );
};

export default Dashboard;
