export interface ApiCredentials {
  apiSportsKey: string;
  rapidApiKey: string;
  openf1Token?: string;
  useLiveApi: boolean;
}

export type DataSourceMode = 'live' | 'fallback' | 'demo';

export interface ApiStatus {
  isConfigured: boolean;
  useLiveApi: boolean;
  activeKeyType: 'public-feeds' | 'api-sports' | 'rapidapi';
  lastSyncedAt: string | null;
  dataSource: DataSourceMode;
}
