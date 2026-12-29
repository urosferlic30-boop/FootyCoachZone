export type PlayerPosition =
  | 'GOALKEEPER'
  | 'DEFENDER'
  | 'MIDFIELDER'
  | 'FORWARD';

export interface Player {
  id: number;
  firstName: string;
  lastName: string;
  shirtNumber: number;
  position: PlayerPosition;
  notes?: string;
}

export interface PlayerFormValues {
  firstName: string;
  lastName: string;
  shirtNumber: string;
  position: PlayerPosition;
  notes: string;
}

export interface PlayerValidationErrors {
  firstName?: string;
  lastName?: string;
  shirtNumber?: string;
  position?: string;
  notes?: string;
}

export interface PlayerValidationResult {
  valid: boolean;
  errors: PlayerValidationErrors;
}
