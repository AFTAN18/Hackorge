import { AppConfig } from './types';

export const DEFAULT_CONFIG: AppConfig = {
  channelId: '',
  readApiKey: ''
};

// Polling interval in milliseconds
export const POLLING_INTERVAL = 15000;

// Thresholds for Health Check
export const OFFLINE_THRESHOLD_MS = 120000; // 2 minutes without update = Offline
export const LATENCY_WARNING_MS = 2000; // API fetch taking longer than 2s

export const CHART_GRADIENTS = {
  cyan: ['#22d3ee', 'rgba(34, 211, 238, 0)'],
  teal: ['#14b8a6', 'rgba(20, 184, 166, 0)'],
};
