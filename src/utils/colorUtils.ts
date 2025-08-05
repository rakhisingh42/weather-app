import type { ColorRule, WeatherData } from '../types';
import { getValueForTime, getAverageValueForTimeRange } from '../services/weatherApi';

export const calculatePolygonColor = (
  weatherData: WeatherData[],
  colorRules: ColorRule[],
  selectedTime: Date,
  isRangeMode: boolean,
  startTime?: Date,
  endTime?: Date,
  field: string = 'temperature_2m'
): string => {
  if (weatherData.length === 0 || colorRules.length === 0) {
    return '#cccccc'; // Default gray color
  }

  let value: number;

  if (isRangeMode && startTime && endTime) {
    // Calculate average value for the time range
    value = getAverageValueForTimeRange(weatherData, startTime, endTime, field);
  } else {
    // Get value for the specific time
    value = getValueForTime(weatherData, selectedTime, field);
  }

  // Sort rules by value to ensure proper evaluation order
  const sortedRules = [...colorRules].sort((a, b) => a.value - b.value);

  // Find the first rule that matches
  for (const rule of sortedRules) {
    let matches = false;

    switch (rule.operator) {
      case '=':
        matches = value === rule.value;
        break;
      case '<':
        matches = value < rule.value;
        break;
      case '>':
        matches = value > rule.value;
        break;
      case '<=':
        matches = value <= rule.value;
        break;
      case '>=':
        matches = value >= rule.value;
        break;
    }

    if (matches) {
      return rule.color;
    }
  }

  // If no rule matches, return the color of the last rule or default
  return sortedRules.length > 0 ? sortedRules[sortedRules.length - 1].color : '#cccccc';
};

export const getPolygonCentroid = (coordinates: [number, number][]): [number, number] => {
  if (coordinates.length === 0) {
    return [0, 0];
  }

  const sumLat = coordinates.reduce((sum, coord) => sum + coord[0], 0);
  const sumLng = coordinates.reduce((sum, coord) => sum + coord[1], 0);

  return [sumLat / coordinates.length, sumLng / coordinates.length];
};

export const getPolygonBounds = (coordinates: [number, number][]): {
  north: number;
  south: number;
  east: number;
  west: number;
} => {
  if (coordinates.length === 0) {
    return { north: 0, south: 0, east: 0, west: 0 };
  }

  const lats = coordinates.map(coord => coord[0]);
  const lngs = coordinates.map(coord => coord[1]);

  return {
    north: Math.max(...lats),
    south: Math.min(...lats),
    east: Math.max(...lngs),
    west: Math.min(...lngs)
  };
};

export const formatTemperature = (temp: number): string => {
  return `${temp.toFixed(1)}°C`;
};

export const getColorDescription = (color: string): string => {
  const colorMap: { [key: string]: string } = {
    '#ff4444': 'Red (Cold)',
    '#4444ff': 'Blue (Cool)',
    '#44ff44': 'Green (Warm)',
    '#ffff44': 'Yellow (Hot)',
    '#ff44ff': 'Magenta',
    '#44ffff': 'Cyan',
    '#cccccc': 'Gray (No Data)'
  };

  return colorMap[color] || `Custom (${color})`;
}; 