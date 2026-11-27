export interface ApiCredentials {
  apiSportsKey: string;
  rapidApiKey: string;
  footballKey?: string;
  basketballKey?: string;
  f1Key?: string;
  cricketKey?: string;
  combatKey?: string;
  useLiveApi: boolean;
}

export interface ApiStatus {
  isConfigured: boolean;
  activeKeyType: 'api-sports' | 'rapidapi' | 'none';
  footballStatus: 'connected' | 'demo' | 'error';
  basketballStatus: 'connected' | 'demo' | 'error';
  f1Status: 'connected' | 'demo' | 'error';
  cricketStatus: 'connected' | 'demo' | 'error';
  combatStatus: 'connected' | 'demo' | 'error';
  lastChecked?: string;
  errorMessage?: string;
}
