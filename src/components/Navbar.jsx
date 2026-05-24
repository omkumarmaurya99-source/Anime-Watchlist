import React from 'react';
import { useWatchlist } from '../context/WatchlistContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Flame, Skull } from 'lucide-react';

export function Navbar({ onToggleWatchlist, showWatchlist }) {
  const { totalEpisodes, watchlist } = useWatchlist();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-red-500/20 bg-background/70 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center">
            <div className="absolute inset-0 rounded-sm bg-gradient-to-br from-red-600 to-orange-500 rotate-45 scale-75" />
            <div className="absolute inset-0 rounded-sm bg-gradient-to-br from-red-600 to-orange-500 rotate-[30deg] scale-75 opacity-50" />
            <Skull className="relative h-5 w-5 text-white z-10" />
          </div>
          <div className="flex flex-col leading-none">
            <span 
              className="glitch-text font-chaos text-xl font-black tracking-wider text-red-500"
              data-text="Kaø$ Library"
            >
              Kaø$ Library
            </span>
            <span className="text-[9px] font-medium uppercase tracking-[0.4em] text-muted-foreground mt-0.5">
              混沌の図書館
            </span>
          </div>
        </div>

        {/* Watchlist Toggle */}
        <Button
          id="watchlist-toggle"
          variant="outline"
          onClick={onToggleWatchlist}
          className={`relative gap-2 font-chaos text-xs uppercase tracking-wider transition-all duration-300 border-red-500/30 ${
            showWatchlist 
              ? 'bg-red-500/15 text-red-400 border-red-500/50 shadow-lg shadow-red-500/10' 
              : 'hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/40'
          }`}
        >
          <Flame className={`h-4 w-4 ${watchlist.length > 0 ? 'text-orange-400 animate-pulse' : ''}`} />
          <span className="hidden sm:inline">Queue</span>
          {watchlist.length > 0 && (
            <Badge className="ml-1 h-5 min-w-[20px] rounded-sm bg-red-600 px-1.5 text-[10px] font-bold text-white border-0 shadow-lg shadow-red-500/40 font-chaos">
              {watchlist.length}
            </Badge>
          )}
          {totalEpisodes > 0 && (
            <span className="hidden sm:flex items-center text-[10px] text-muted-foreground ml-1 font-sans">
              {totalEpisodes} eps
            </span>
          )}
        </Button>
      </div>
    </nav>
  );
}
