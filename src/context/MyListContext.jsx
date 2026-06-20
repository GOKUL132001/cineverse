import React, { createContext, useContext, useState, useEffect } from 'react';

const MyListContext = createContext();

export const MyListProvider = ({ children }) => {
  // Watchlist State
  const [myListIds, setMyListIds] = useState(() => {
    try {
      const saved = localStorage.getItem('cineverse_my_list');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Failed to parse watchlist from localStorage:', e);
      return [];
    }
  });

  // Watched History State
  const [watchedHistoryIds, setWatchedHistoryIds] = useState(() => {
    try {
      const saved = localStorage.getItem('cineverse_watched_history');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Failed to parse watched history from localStorage:', e);
      return [];
    }
  });

  // Watchlist Sync
  useEffect(() => {
    localStorage.setItem('cineverse_my_list', JSON.stringify(myListIds));
  }, [myListIds]);

  // Watched History Sync
  useEffect(() => {
    localStorage.setItem('cineverse_watched_history', JSON.stringify(watchedHistoryIds));
  }, [watchedHistoryIds]);

  // Watchlist Handlers
  const toggleMyList = (id) => {
    setMyListIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const isInList = (id) => myListIds.includes(id);

  // Watched History Handlers
  const addToWatchedHistory = (id) => {
    setWatchedHistoryIds((prev) => {
      // Remove if already exists to push it to the top/front of history
      const filtered = prev.filter(item => item !== id);
      return [id, ...filtered];
    });
  };

  const removeFromWatchedHistory = (id) => {
    setWatchedHistoryIds((prev) => prev.filter(item => item !== id));
  };

  const clearWatchedHistory = () => {
    setWatchedHistoryIds([]);
  };

  return (
    <MyListContext.Provider value={{ 
      myListIds, 
      toggleMyList, 
      isInList,
      watchedHistoryIds,
      addToWatchedHistory,
      removeFromWatchedHistory,
      clearWatchedHistory
    }}>
      {children}
    </MyListContext.Provider>
  );
};

export const useMyList = () => {
  const context = useContext(MyListContext);
  if (!context) {
    throw new Error('useMyList must be used within a MyListProvider');
  }
  return context;
};
