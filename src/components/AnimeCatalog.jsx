import React, { useEffect, useState } from 'react';
import { AnimeCard } from './AnimeCard';
import { Search, X } from 'lucide-react';

export function AnimeCatalog() {
  const [animeList, setAnimeList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGenre, setActiveGenre] = useState('All');

  useEffect(() => {
    fetch('/data.json')
      .then((res) => res.json())
      .then((data) => {
        setAnimeList(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching anime data:', error);
        setLoading(false);
      });
  }, []);

  const allGenres = ['All', ...new Set(animeList.flatMap((a) => a.genres))];

  const filteredAnime = animeList.filter((anime) => {
    const matchesSearch = anime.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = activeGenre === 'All' || anime.genres.includes(activeGenre);
    return matchesSearch && matchesGenre;
  });

  if (loading) {
    return (
      <div className="py-10">
        <div className="skeleton h-14 w-80 mb-3" />
        <div className="skeleton h-5 w-96 mb-8" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton aspect-[3/4] rounded-sm" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="py-10">
      {/* Hero Header */}
      <div className="mb-12 relative">
        {/* Japanese watermark behind heading */}
        <div className="absolute -top-4 -left-2 text-[120px] md:text-[180px] font-black leading-none text-red-500/[0.04] font-chaos select-none pointer-events-none tracking-tighter">
          混沌
        </div>

        <div className="relative z-10">
          <div className="mb-3 flex items-center gap-3">
            <div className="h-px w-8 bg-red-500" />
            <span className="text-[11px] font-chaos uppercase tracking-[0.5em] text-red-500/70">
              Browse the Archives
            </span>
          </div>

          <h1 className="relative mb-4">
            <span className="block text-2xl md:text-3xl font-medium tracking-wide text-muted-foreground/60 mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              the
            </span>
            <span className="relative block">
              <span 
                className="glitch-text font-chaos text-6xl md:text-8xl lg:text-9xl font-black tracking-tight leading-[0.85] bg-clip-text text-transparent"
                data-text="COLLECTION"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #ff2d55 0%, #ff6b3d 30%, #ffb347 50%, #ff6b3d 70%, #ff2d55 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter: 'drop-shadow(0 0 30px rgba(255, 45, 85, 0.3))',
                }}
              >
                COLLECTION
              </span>
              {/* Underline accent */}
              <div className="mt-2 h-1 w-32 bg-gradient-to-r from-red-500 via-orange-400 to-transparent" />
            </span>
          </h1>

          <p className="text-muted-foreground text-sm md:text-base max-w-md leading-relaxed mt-4">
            Curated chaos. Handpicked series. Zero filler.
            <span className="block text-red-500/40 text-xs mt-1 font-chaos tracking-widest">全てが混沌 — ALL IS CHAOS</span>
          </p>
        </div>
        
        {/* Decorative line */}
        <div className="mt-8 h-px w-full bg-gradient-to-r from-red-500/40 via-orange-500/20 to-transparent" />
      </div>

      {/* Search & Filters */}
      <div className="mb-8 space-y-4">
        {/* Search bar */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-red-500/50" />
          <input
            id="search-anime"
            type="text"
            placeholder="検索 — Search titles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full border border-border/50 bg-card/50 backdrop-blur-sm pl-10 pr-10 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-red-500/40 focus:border-red-500/40 transition-all"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-red-400 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Genre pills */}
        <div className="flex flex-wrap gap-2">
          {allGenres.map((genre) => (
            <button
              key={genre}
              onClick={() => setActiveGenre(genre)}
              className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-all duration-300 font-chaos ${
                activeGenre === genre
                  ? 'bg-red-600 text-white shadow-md shadow-red-500/30'
                  : 'bg-card/80 text-muted-foreground border border-border/40 hover:border-red-500/30 hover:text-red-400'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="flex items-center gap-3 mb-6">
        <div className="h-px flex-1 bg-border/30" />
        <p className="text-[10px] font-chaos uppercase tracking-[0.3em] text-muted-foreground">
          {filteredAnime.length} of {animeList.length} entries
        </p>
        <div className="h-px flex-1 bg-border/30" />
      </div>
      
      {/* Grid */}
      {filteredAnime.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredAnime.map((anime, index) => (
            <AnimeCard key={anime.id} anime={anime} index={index} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="text-6xl mb-4 grayscale opacity-50">💀</div>
          <h3 className="text-xl font-bold mb-2 font-chaos tracking-wide">VOID</h3>
          <p className="text-muted-foreground max-w-sm text-sm">
            Nothing matches your search. The chaos consumed it.
          </p>
        </div>
      )}
    </div>
  );
}
