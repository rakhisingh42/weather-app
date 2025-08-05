import type { WeatherData, MapBounds } from '../types';

const OPEN_METEO_BASE_URL = 'https://archive-api.open-meteo.com/v1/archive';

export interface WeatherApiParams {
  latitude: number;
  longitude: number;
  start_date: string;
  end_date: string;
  hourly: string;
}

export const fetchWeatherData = async (
  latitude: number,
  longitude: number,
  startDate: string,
  endDate: string,
  hourly: string = 'temperature_2m'
): Promise<WeatherData[]> => {
  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    start_date: startDate,
    end_date: endDate,
    hourly: hourly
  });

  try {
    const response = await fetch(`${OPEN_METEO_BASE_URL}?${params}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (!data.hourly || !data.hourly.time || !data.hourly[hourly]) {
      throw new Error('Invalid data format received from API');
    }

    const times = data.hourly.time;
    const values = data.hourly[hourly];
    
    return times.map((time: string, index: number) => ({
      time,
      [hourly]: values[index],
      latitude,
      longitude
    })) as WeatherData[];
    
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
};

export const fetchWeatherDataForBounds = async (
  bounds: MapBounds,
  startDate: string,
  endDate: string,
  hourly: string = 'temperature_2m'
): Promise<WeatherData[]> => {
  // For simplicity, we'll fetch data for the center point of the bounds
  // In a real application, you might want to fetch data for multiple points
  const centerLat = (bounds.north + bounds.south) / 2;
  const centerLng = (bounds.east + bounds.west) / 2;
  
  return fetchWeatherData(centerLat, centerLng, startDate, endDate, hourly);
};

export const getAverageValueForTimeRange = (
  data: WeatherData[],
  startTime: Date,
  endTime: Date,
  field: string = 'temperature_2m'
): number => {
  const filteredData = data.filter(item => {
    const itemTime = new Date(item.time);
    return itemTime >= startTime && itemTime <= endTime;
  });

  if (filteredData.length === 0) {
    return 0;
  }

  const sum = filteredData.reduce((acc, item) => {
    return acc + (item[field as keyof WeatherData] as number);
  }, 0);

  return sum / filteredData.length;
};

export const getValueForTime = (
  data: WeatherData[],
  time: Date,
  field: string = 'temperature_2m'
): number => {
  const targetTime = time.toISOString().slice(0, 13) + ':00'; // Format to match API time format
  
  const matchingData = data.find(item => item.time === targetTime);
  
  if (matchingData) {
    return matchingData[field as keyof WeatherData] as number;
  }
  
  // If exact time not found, find the closest time
  const closest = data.reduce((prev, curr) => {
    const prevTime = new Date(prev.time).getTime();
    const currTime = new Date(curr.time).getTime();
    const targetTimeMs = time.getTime();
    
    return Math.abs(currTime - targetTimeMs) < Math.abs(prevTime - targetTimeMs) ? curr : prev;
  });
  
  return closest[field as keyof WeatherData] as number;
};

// Mock data for development/testing
export const getMockWeatherData = (
  latitude: number,
  longitude: number,
  startDate: string,
  endDate: string
): WeatherData[] => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const data: WeatherData[] = [];
  
  for (let time = new Date(start); time <= end; time.setHours(time.getHours() + 1)) {
    // Generate realistic temperature data with some variation
    const baseTemp = 20; // Base temperature
    const variation = Math.sin(time.getHours() / 24 * Math.PI) * 10; // Daily variation
    const randomVariation = (Math.random() - 0.5) * 5; // Random variation
    
    data.push({
      time: time.toISOString().slice(0, 13) + ':00',
      temperature_2m: baseTemp + variation + randomVariation,
      latitude,
      longitude
    });
  }
  
  return data;
}; 