export enum ViewState {
  LANDING = 'LANDING',
  DASHBOARD = 'DASHBOARD',
  ACTIVITY = 'ACTIVITY',
  CONNECTION = 'CONNECTION',
  HEALTH = 'HEALTH'
}

export interface ThingSpeakFeed {
  created_at: string;
  entry_id: number;
  field1: string | null; // Entry Count
  field2: string | null; // Exit Count
  field3: string | null; // Occupancy
  field4: string | null; // PIR Status (1=Motion, 0=None)
  field5: string | null; // Ultrasonic Distance (cm)
}

export interface ThingSpeakChannel {
  id: number;
  name: string;
  description: string;
  updated_at: string;
  last_entry_id: number;
}

export interface ThingSpeakData {
  channel: ThingSpeakChannel;
  feeds: ThingSpeakFeed[];
}

export interface AppConfig {
  channelId: string;
  readApiKey: string;
}

// Re-export for compatibility if needed, but we mostly use ThingSpeakFeed now
export interface LogEntry extends ThingSpeakFeed {}
