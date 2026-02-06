
export interface AudioAnalysis {
  volume: number;
  isBlowing: boolean;
}

export enum AppState {
  IDLE = 'IDLE',
  ACTIVE = 'ACTIVE',
  CELEBRATION = 'CELEBRATION'
}
