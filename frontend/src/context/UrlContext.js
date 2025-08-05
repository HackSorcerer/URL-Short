import React, { createContext, useContext, useState, useEffect } from 'react';

const UrlContext = createContext();

export const useUrlContext = () => {
  const context = useContext(UrlContext);
  if (!context) {
    throw new Error('useUrlContext must be used within a UrlProvider');
  }
  return context;
};

export const UrlProvider = ({ children }) => {
  const [recentUrls, setRecentUrls] = useState([]);

  // Load recent URLs from localStorage on mount
  useEffect(() => {
    const savedUrls = localStorage.getItem('recentUrls');
    if (savedUrls) {
      try {
        setRecentUrls(JSON.parse(savedUrls));
      } catch (error) {
        console.error('Error loading recent URLs:', error);
      }
    }
  }, []);

  // Save recent URLs to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('recentUrls', JSON.stringify(recentUrls));
  }, [recentUrls]);

  const addRecentUrl = (urlData) => {
    setRecentUrls(prev => {
      const newUrls = [urlData, ...prev.filter(url => url.shortId !== urlData.shortId)];
      return newUrls.slice(0, 5); // Keep only the last 5 URLs
    });
  };

  const clearRecentUrls = () => {
    setRecentUrls([]);
  };

  const value = {
    recentUrls,
    addRecentUrl,
    clearRecentUrls,
  };

  return (
    <UrlContext.Provider value={value}>
      {children}
    </UrlContext.Provider>
  );
}; 