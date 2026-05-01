

import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { fetchAppsApi } from '../utils/apiService';

const MarketplaceContext = createContext(null);

export function MarketplaceProvider({ children }) {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(0);

  const loadApps = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchAppsApi();

      const formatted = data.map((item) => ({
        ...item,
        id: String(item.id),
        // ✅ imageUrls array from backend
        imageUrls: Array.isArray(item.imageUrls) && item.imageUrls.length > 0
          ? item.imageUrls
          : item.imageUrl ? [item.imageUrl] : [],
        // ✅ primary image for backward compat
        imageUrl: item.imageUrl ||
          (Array.isArray(item.imageUrls) && item.imageUrls.length > 0
            ? item.imageUrls[0]
            : null),
        image: item.imageUrl ? { uri: item.imageUrl } : null,
        price: item.price ? Number(item.price) : 0,
        isUserUploaded: true,
      }));

      setApps(formatted);
      setLastRefresh(Date.now());
    } catch (error) {
      console.log('MarketplaceContext loadApps error:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadApps();
  }, [loadApps]);

  const addApp = async (formData) => {
    const newApp = {
      id: `app-${Date.now()}`,
      title: formData.title,
      description: formData.description,
      category: formData.category,
      price: formData.price ? Number(formData.price) : 0,
      imageUrls: formData.images ? formData.images.map(img => img.uri) : [],
      imageUrl: formData.images && formData.images.length > 0 ? formData.images[0].uri : null,
      image: formData.images && formData.images.length > 0 ? formData.images[0] : null,
      ownerName: formData.ownerName,
      ownerEmail: formData.ownerEmail,
      ownerPhone: formData.ownerPhone,
      company: formData.company,
      features: formData.features,
      isUserUploaded: true,
      status: 'pending',
    };
    setApps((prev) => [newApp, ...prev]);
    return newApp;
  };

  const refreshApps = useCallback(async () => {
    await loadApps();
  }, [loadApps]);

  const value = useMemo(
    () => ({ apps, loading, lastRefresh, addApp, refreshApps }),
    [apps, loading, lastRefresh, refreshApps]
  );

  return (
    <MarketplaceContext.Provider value={value}>
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const context = useContext(MarketplaceContext);
  if (!context) throw new Error('useMarketplace must be used inside MarketplaceProvider');
  return context;
}

