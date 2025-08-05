import { create } from 'zustand';
import type { Polygon, DataSource, TimelineRange, WeatherData } from '../types';

interface AppState {
  // Timeline state
  timelineRange: TimelineRange;
  isRangeMode: boolean;
  
  // Map state
  polygons: Polygon[];
  drawingMode: boolean;
  currentPolygon: [number, number][];
  
  // Data sources
  dataSources: DataSource[];
  selectedDataSource: string;
  
  // Weather data cache
  weatherDataCache: Map<string, WeatherData[]>;
  
  // Actions
  setTimelineRange: (range: TimelineRange) => void;
  toggleRangeMode: () => void;
  addPolygon: (polygon: Polygon) => void;
  removePolygon: (id: string) => void;
  updatePolygon: (id: string, updates: Partial<Polygon>) => void;
  setDrawingMode: (mode: boolean) => void;
  addPointToCurrentPolygon: (point: [number, number]) => void;
  clearCurrentPolygon: () => void;
  setSelectedDataSource: (id: string) => void;
  addDataSource: (dataSource: DataSource) => void;
  updateDataSource: (id: string, updates: Partial<DataSource>) => void;
  removeDataSource: (id: string) => void;
  cacheWeatherData: (key: string, data: WeatherData[]) => void;
  getWeatherData: (key: string) => WeatherData[] | undefined;
}

const getInitialTimelineRange = (): TimelineRange => {
  const now = new Date();
  const start = new Date(now.getTime() - 15 * 24 * 60 * 60 * 1000); // 15 days ago
  const end = new Date(now.getTime() + 15 * 24 * 60 * 60 * 1000); // 15 days from now
  return { start, end, selectedHour: now };
};

const defaultDataSource: DataSource = {
  id: 'open-meteo',
  name: 'Open-Meteo Temperature',
  field: 'temperature_2m',
  colorRules: [
    { id: '1', operator: '<', value: 10, color: '#ff4444' },
    { id: '2', operator: '>=', value: 10, color: '#4444ff' },
    { id: '3', operator: '>=', value: 25, color: '#44ff44' }
  ]
};

export const useStore = create<AppState>((set, get) => ({
  // Initial state
  timelineRange: getInitialTimelineRange(),
  isRangeMode: false,
  polygons: [],
  drawingMode: false,
  currentPolygon: [],
  dataSources: [defaultDataSource],
  selectedDataSource: 'open-meteo',
  weatherDataCache: new Map(),
  
  // Actions
  setTimelineRange: (range) => set({ timelineRange: range }),
  
  toggleRangeMode: () => set((state) => ({ isRangeMode: !state.isRangeMode })),
  
  addPolygon: (polygon) => set((state) => ({
    polygons: [...state.polygons, polygon],
    drawingMode: false,
    currentPolygon: []
  })),
  
  removePolygon: (id) => set((state) => ({
    polygons: state.polygons.filter(p => p.id !== id)
  })),
  
  updatePolygon: (id, updates) => set((state) => ({
    polygons: state.polygons.map(p => 
      p.id === id ? { ...p, ...updates } : p
    )
  })),
  
  setDrawingMode: (mode) => set({ drawingMode: mode }),
  
  addPointToCurrentPolygon: (point) => set((state) => {
    console.log('Store: Adding point to current polygon:', point);
    const newPolygon = [...state.currentPolygon, point];
    console.log('Store: New polygon length:', newPolygon.length);
    return { currentPolygon: newPolygon };
  }),
  
  clearCurrentPolygon: () => set({ currentPolygon: [] }),
  
  setSelectedDataSource: (id) => set({ selectedDataSource: id }),
  
  addDataSource: (dataSource) => set((state) => ({
    dataSources: [...state.dataSources, dataSource]
  })),
  
  updateDataSource: (id, updates) => set((state) => ({
    dataSources: state.dataSources.map(ds => 
      ds.id === id ? { ...ds, ...updates } : ds
    )
  })),
  
  removeDataSource: (id) => set((state) => ({
    dataSources: state.dataSources.filter(ds => ds.id !== id)
  })),
  
  cacheWeatherData: (key, data) => set((state) => {
    const newCache = new Map(state.weatherDataCache);
    newCache.set(key, data);
    return { weatherDataCache: newCache };
  }),
  
  getWeatherData: (key) => get().weatherDataCache.get(key)
})); 