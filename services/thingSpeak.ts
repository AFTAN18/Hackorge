import { ThingSpeakData } from '../types';

const BASE_URL = 'https://api.thingspeak.com/channels';

export const fetchThingSpeakData = async (
  channelId: string, 
  apiKey: string, 
  results: number = 60
): Promise<ThingSpeakData | null> => {
  if (!channelId || !apiKey) return null;

  try {
    const response = await fetch(
      `${BASE_URL}/${channelId}/feeds.json?api_key=${apiKey}&results=${results}`
    );

    if (!response.ok) {
      throw new Error(`ThingSpeak API Error: ${response.statusText}`);
    }

    const data: ThingSpeakData = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch ThingSpeak data:", error);
    return null;
  }
};

export const validateConnection = async (channelId: string, apiKey: string): Promise<boolean> => {
  const data = await fetchThingSpeakData(channelId, apiKey, 1);
  return !!data && !!data.channel;
};
