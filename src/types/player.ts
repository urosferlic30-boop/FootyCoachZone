export type PlayerPosition =
  | 'GOALKEEPER'
  | 'DEFENDER'
  | 'MIDFIELDER'
  | 'FORWARD';

export type FormationId =
  | '4-3-3'
  | '4-4-2'
  | '4-2-3-1'
  | '3-5-2'
  | '3-4-3'
  | '3-4-2-1';

export interface FormationSlot {
  id: string;
  label: string;
  role: PlayerPosition;
  x: number;
  y: number;
}

export interface FormationDefinition {
  id: FormationId;
  label: string;
  slots: FormationSlot[];
}

export type LineupAssignments = Record<string, number | null>;

export type PlayerLineupStatus = 'pitch' | 'bench' | 'unassigned';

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
