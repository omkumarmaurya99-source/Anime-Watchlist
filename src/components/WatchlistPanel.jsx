import React from 'react';
import { useWatchlist } from '../context/WatchlistContext';
import { Button } from '@/components/ui/button';
import { X, Trash2, Tv, Star, Skull, Flame } from 'lucide-react';

export function WatchlistPanel({ open, onClose }) {
  const { watchlist, removeFromWatchlist, totalEpisodes } = useWatchlist();

  const estimatedHours = Math.round(totalEpisodes * 24 / 60);

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}
      
      {/* Panel */}
      <div 
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-md border-l border-red-500/20 bg-background/95 backdrop-blur-xl shadow-2xl shadow-red-900/20 transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-red-500/20 px-6 py-4 bg-red-500/5">
          <div>
            <h2 className="text-lg font-black font-chaos tracking-wider text-red-500 flex items-center gap-2">
              <Flame className="h-5 w-5 text-orange-400" />
              BINGE QUEUE
            </h2>
            <p className="text-[10px] text-muted-foreground mt-0.5 font-chaos uppercase tracking-[0.3em]">
              {watchlist.length} titles · {totalEpisodes} episodes
            </p>
          </div>
          <Button 
            id="close-watchlist"
            variant="ghost" 
            size="icon" 
            onClick={onClose}
            className="hover:bg-red-500/10 hover:text-red-400"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Stats */}
        {watchlist.length > 0 && (
          <div className="px-6 py-3 border-b border-border/30">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-muted-foreground">Est. binge time</span>
              <span className="font-bold text-orange-400 font-chaos tracking-wide">
                ~{estimatedHours}h {estimatedHours > 100 ? '(DEGENERATE)' : estimatedHours > 50 ? '(CHAOS)' : '(CASUAL)'}
              </span>
            </div>
            <div className="h-1.5 bg-muted overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 transition-all duration-700 ease-out"
                style={{ width: `${Math.min((totalEpisodes / 400) * 100, 100)}%` }}
              />
            </div>
            <div className="flex justify-between mt-1 text-[9px] text-muted-foreground/50 font-chaos">
              <span>0</span>
              <span>MAXIMUM CHAOS</span>
            </div>
          </div>
        )}

        {/* List */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2" style={{ maxHeight: 'calc(100vh - 180px)' }}>
          {watchlist.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-20 w-20 items-center justify-center mb-4 relative">
                <Skull className="h-12 w-12 text-muted-foreground/30" />
              </div>
              <h3 className="text-base font-bold mb-1 font-chaos tracking-wider text-muted-foreground">
                EMPTY VOID
              </h3>
              <p className="text-xs text-muted-foreground/60 max-w-[220px]">
                Your queue is barren. Go add some anime before the void consumes you.
              </p>
            </div>
          ) : (
            watchlist.map((anime, index) => (
              <div 
                key={anime.id} 
                className="group flex items-center gap-3 border border-border/30 bg-card/50 p-2.5 transition-all duration-300 hover:border-red-500/30 hover:bg-red-500/5 animate-fade-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Number */}
                <span className="text-[10px] font-chaos text-muted-foreground/30 w-5 text-right font-bold">
                  {String(index + 1).padStart(2, '0')}
                </span>

                {/* Thumbnail */}
                <div className="relative h-14 w-10 flex-shrink-0 overflow-hidden">
                  <img 
                    src={anime.image} 
                    alt={anime.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold leading-tight truncate">
                    {anime.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <Tv className="h-2.5 w-2.5 text-red-400" />
                      {anime.episodeCount} eps
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-yellow-500">
                      <Star className="h-2.5 w-2.5 fill-yellow-500" />
                      {anime.rating}
                    </span>
                  </div>
                </div>

                {/* Remove */}
                <Button
                  id={`watchlist-remove-${anime.id}`}
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 flex-shrink-0 opacity-0 group-hover:opacity-100 hover:bg-red-500/15 hover:text-red-400 transition-all duration-200"
                  onClick={() => removeFromWatchlist(anime.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
