import React from 'react';
import { Card, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useWatchlist } from '../context/WatchlistContext';
import { Check, Plus, Star, Tv, Zap } from 'lucide-react';

export function AnimeCard({ anime, index = 0 }) {
  const { watchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
  
  const inWatchlist = watchlist.some((item) => item.id === anime.id);

  return (
    <div
      className="animate-fade-in-up"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <Card 
        className="group relative overflow-hidden border-border/30 bg-card/80 backdrop-blur-sm transition-all duration-500 hover:border-red-500/40 hover:shadow-2xl hover:shadow-red-500/10 hover:-translate-y-2"
        style={{
          animation: 'borderGlow 4s ease-in-out infinite',
        }}
      >
        {/* Scanline overlay */}
        <div className="scanline-effect absolute inset-0 pointer-events-none z-10 opacity-50" />
        
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          <img 
            src={anime.image} 
            alt={anime.title} 
            className="object-cover w-full h-full transition-all duration-700 ease-out group-hover:scale-110 group-hover:saturate-[1.3]"
            loading="lazy"
          />
          
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
          <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Corner accent */}
          <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-l-[40px] border-t-red-600 border-l-transparent z-10" />
          
          {/* Status tag */}
          <div className="absolute top-3 left-0 z-10">
            <div className={`px-3 py-1 text-[9px] font-black uppercase tracking-[0.2em] font-chaos ${
              anime.status === 'Ongoing' 
                ? 'bg-cyan-500 text-black' 
                : 'bg-red-600 text-white'
            }`}>
              {anime.status === 'Ongoing' ? '⚡ LIVE' : '✓ FIN'}
            </div>
          </div>

          {/* Rating pill */}
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1 bg-black/70 backdrop-blur-md px-2 py-1 border border-yellow-500/30">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-bold text-yellow-400 font-chaos">{anime.rating}</span>
          </div>

          {/* Bottom info overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
            {/* Genres */}
            <div className="flex flex-wrap gap-1 mb-3">
              {anime.genres.map((genre) => (
                <span 
                  key={genre} 
                  className="text-[9px] font-bold uppercase tracking-wider text-cyan-300/90 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 backdrop-blur-sm"
                >
                  {genre}
                </span>
              ))}
            </div>

            {/* Title */}
            <h3 className="text-lg font-bold leading-tight text-white line-clamp-2 mb-1 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] font-chaos tracking-wide">
              {anime.title}
            </h3>

            {/* Meta */}
            <div className="flex items-center gap-3 text-xs text-white/50">
              <span className="flex items-center gap-1">
                <Tv className="h-3 w-3 text-red-400" />
                {anime.episodeCount} eps
              </span>
              <span className="text-red-500">◆</span>
              <span>{anime.year}</span>
            </div>
          </div>
        </div>

        {/* Action */}
        <CardFooter className="p-3 relative z-10 chaos-border-top">
          {inWatchlist ? (
            <Button 
              id={`remove-${anime.id}`}
              variant="secondary" 
              size="sm"
              className="w-full bg-emerald-500/10 hover:bg-red-500/10 text-emerald-400 hover:text-red-400 border border-emerald-500/20 hover:border-red-500/30 transition-all duration-300 group/btn font-chaos text-[10px] uppercase tracking-widest"
              onClick={() => removeFromWatchlist(anime.id)}
            >
              <Check className="mr-2 h-4 w-4 group-hover/btn:hidden" />
              <span className="group-hover/btn:hidden">Queued</span>
              <span className="hidden group-hover/btn:inline text-red-400">⨯ Drop</span>
            </Button>
          ) : (
            <Button 
              id={`add-${anime.id}`}
              size="sm"
              className="w-full bg-gradient-to-r from-red-600 via-red-500 to-orange-500 hover:from-red-500 hover:via-orange-500 hover:to-yellow-500 text-white border-0 shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transition-all duration-300 hover:scale-[1.02] active:scale-[0.97] font-chaos text-[10px] uppercase tracking-widest"
              onClick={() => addToWatchlist(anime)}
            >
              <Zap className="mr-2 h-4 w-4" />
              Add to Queue
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
