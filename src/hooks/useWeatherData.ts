import { useEffect, useState, useCallback, useRef } from 'react';
import { useStore } from '../store/useStore';
import { getMockWeatherData } from '../services/weatherApi';
import { calculatePolygonColor } from '../utils/colorUtils';

export const useWeatherData = () => {
  const {
    polygons,
    timelineRange,
    isRangeMode,
    dataSources,
    weatherDataCache,
    cacheWeatherData,
    updatePolygon
  } = useStore();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const updateTimeoutRef = useRef<number | undefined>(undefined);

  // Function to fetch weather data for a polygon
  const fetchDataForPolygon = useCallback(async (coordinates: [number, number][]) => {
    const centroid = coordinates.reduce(
      (acc, coord) => [acc[0] + coord[0], acc[1] + coord[1]],
      [0, 0]
    ).map(sum => sum / coordinates.length) as [number, number];

    const cacheKey = `${centroid[0]}-${centroid[1]}-${timelineRange.start.toISOString().split('T')[0]}-${timelineRange.end.toISOString().split('T')[0]}`;
    
    // Check if data is already cached
    const cachedData = weatherDataCache.get(cacheKey);
    if (cachedData) {
      return cachedData;
    }

    try {
      setLoading(true);
      setError(null);

      // Use mock data for development (replace with real API call in production)
      const data = getMockWeatherData(
        centroid[0],
        centroid[1],
        timelineRange.start.toISOString().split('T')[0],
        timelineRange.end.toISOString().split('T')[0]
      );

      // Cache the data
      cacheWeatherData(cacheKey, data);
      return data;

    } catch (err) {
      console.error('Error fetching weather data:', err);
      setError('Failed to fetch weather data');
      return [];
    } finally {
      setLoading(false);
    }
  }, [timelineRange, weatherDataCache, cacheWeatherData]);

  // Function to update polygon colors based on current timeline and data
  const updatePolygonColors = useCallback(async () => {
    for (const polygon of polygons) {
      const dataSource = dataSources.find(ds => ds.id === polygon.dataSource);
      if (!dataSource) continue;

      const weatherData = await fetchDataForPolygon(polygon.coordinates);
      if (weatherData.length === 0) continue;

      const newColor = calculatePolygonColor(
        weatherData,
        dataSource.colorRules,
        timelineRange.selectedHour!,
        isRangeMode,
        isRangeMode ? timelineRange.start : undefined,
        isRangeMode ? timelineRange.selectedHour : undefined,
        dataSource.field
      );

      // Only update if color has changed
      if (newColor !== polygon.color) {
        updatePolygon(polygon.id, { color: newColor });
      }
    }
  }, [polygons, dataSources, fetchDataForPolygon, timelineRange, isRangeMode, updatePolygon]);

  // Debounced update function
  const debouncedUpdate = useCallback(() => {
          if (updateTimeoutRef.current) {
        window.clearTimeout(updateTimeoutRef.current);
      }
    
    updateTimeoutRef.current = window.setTimeout(() => {
      if (polygons.length > 0) {
        updatePolygonColors();
      }
    }, 300); // 300ms debounce
  }, [polygons.length, updatePolygonColors]);

  // Update colors when timeline changes
  useEffect(() => {
    debouncedUpdate();
  }, [timelineRange, isRangeMode, debouncedUpdate]);

  // Update colors when data source rules change
  useEffect(() => {
    debouncedUpdate();
  }, [dataSources, debouncedUpdate]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (updateTimeoutRef.current) {
        window.clearTimeout(updateTimeoutRef.current);
      }
    };
  }, []);

  return {
    loading,
    error,
    updatePolygonColors
  };
}; 