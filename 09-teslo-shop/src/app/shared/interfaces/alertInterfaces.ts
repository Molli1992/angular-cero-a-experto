export type AlertType = 'error' | 'success' | 'info' | 'warning';

export interface AlertConfig {
  type: AlertType;
  message: string;
  onClick: () => void;
}
