import React, { createContext, useState, useContext, useMemo } from 'react';

const WatchlistContext = createContext();

export const useWatchlist = () => {
  return useContext(WatchlistContext);
};

export const WatchlistProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState([]);

  const addToWatchlist = (anime) => {
    setWatchlist((prev) => {
      if (!prev.find((item) => item.id === anime.id)) {
        return [...prev, anime];
      }
      return prev;
    });
  };

  const removeFromWatchlist = (id) => {
    setWatchlist((prev) => prev.filter((item) => item.id !== id));
  };

  const totalEpisodes = useMemo(() => {
    return watchlist.reduce((total, anime) => total + anime.episodeCount, 0);
  }, [watchlist]);

  const value = {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    totalEpisodes,
  };

  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  );
};
