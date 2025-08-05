export interface Polygon {
  id: string;
  coordinates: [number, number][];
  dataSource: string;
  color: string;
  name?: string;
}

export interface DataSource {
  id: string;
  name: string;
  field: string;
  colorRules: ColorRule[];
}

export interface ColorRule {
  id: string;
  operator: '=' | '<' | '>' | '<=' | '>=';
  value: number;
  color: string;
}

export interface TimelineRange {
  start: Date;
  end: Date;
  selectedHour?: Date;
}

export interface WeatherData {
  time: string;
  temperature_2m: number;
  latitude: number;
  longitude: number;
}

export interface MapBounds {
  north: number;
  south: number;
  east: number;
  west: number;
} 