export interface Coordinates {
  lat: number;
  lng: number;
  altitude?: number;
}

export interface LocationData {
  name: string;
  description: string;
  facts: string[];
  coordinates: Coordinates;
  type: 'city' | 'landmark' | 'water' | 'terrain' | 'unknown';
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  text: string;
  timestamp: number;
}

export enum ViewMode {
  SATELLITE = 'SATELLITE',
  DAY_NIGHT = 'DAY_NIGHT',
}
