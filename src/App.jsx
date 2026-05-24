import React from 'react';
import { Navbar } from './components/Navbar';
import { AnimeCatalog } from './components/AnimeCatalog';
import { WatchlistPanel } from './components/WatchlistPanel';
import { useState } from 'react';

function App() {
  const [showWatchlist, setShowWatchlist] = useState(false);

  return (
    <div className="noise-overlay min-h-screen bg-background text-foreground selection:bg-red-500/30 selection:text-white">
      {/* Chaotic background blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-60 -right-60 h-[600px] w-[600px] rounded-full bg-red-600/8 blur-[150px] animate-float" />
        <div className="absolute top-1/3 -left-40 h-[500px] w-[500px] rounded-full bg-cyan-500/6 blur-[130px] animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-0 right-1/3 h-[400px] w-[400px] rounded-full bg-fuchsia-600/6 blur-[120px] animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-2/3 left-1/2 h-[300px] w-[300px] rounded-full bg-orange-500/5 blur-[100px] animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <Navbar onToggleWatchlist={() => setShowWatchlist(!showWatchlist)} showWatchlist={showWatchlist} />
      
      {/* Scrolling kanji ticker */}
      <div className="w-full overflow-hidden border-b border-border/30 bg-red-500/5 py-1">
        <div className="animate-marquee whitespace-nowrap flex">
          <span className="text-[10px] tracking-[0.3em] text-red-500/40 font-chaos uppercase mx-4">
            カオスライブラリー ◆ CHAOS NEVER DIES ◆ 混沌の図書館 ◆ BINGE OR DIE ◆ アニメは人生 ◆ EMBRACE THE VOID ◆ 壊れた世界 ◆ NO FILLER ARC ◆ カオスライブラリー ◆ CHAOS NEVER DIES ◆ 混沌の図書館 ◆ BINGE OR DIE ◆ アニメは人生 ◆ EMBRACE THE VOID ◆ 壊れた世界 ◆ NO FILLER ARC ◆
          </span>
          <span className="text-[10px] tracking-[0.3em] text-red-500/40 font-chaos uppercase mx-4">
            カオスライブラリー ◆ CHAOS NEVER DIES ◆ 混沌の図書館 ◆ BINGE OR DIE ◆ アニメは人生 ◆ EMBRACE THE VOID ◆ 壊れた世界 ◆ NO FILLER ARC ◆ カオスライブラリー ◆ CHAOS NEVER DIES ◆ 混沌の図書館 ◆ BINGE OR DIE ◆ アニメは人生 ◆ EMBRACE THE VOID ◆ 壊れた世界 ◆ NO FILLER ARC ◆
          </span>
        </div>
      </div>

      <main className="container mx-auto px-4 md:px-8 pb-12">
        <AnimeCatalog />
      </main>

      <WatchlistPanel open={showWatchlist} onClose={() => setShowWatchlist(false)} />
    </div>
  );
}

export default App;
