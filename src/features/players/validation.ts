import {
  Player,
  PlayerFormValues,
  PlayerPosition,
  PlayerValidationErrors,
  PlayerValidationResult,
} from '../../types/player';
import { PLAYER_POSITIONS } from './constants';

const VALID_POSITIONS: PlayerPosition[] = PLAYER_POSITIONS.map((p) => p.value);
const MAX_NAME_LENGTH = 40;
const MAX_NOTES_LENGTH = 200;

export function parseShirtNumber(rawValue: string): number | null {
  const trimmed = rawValue.trim();
  if (!/^\d+$/.test(trimmed)) {
    return null;
  }

  const parsed = Number.parseInt(trimmed, 10);
  if (!Number.isInteger(parsed)) {
    return null;
  }

  return parsed;
}

export function validatePlayerForm(
  values: PlayerFormValues,
  existingPlayers: Player[],
  editingPlayerId?: number | null
): PlayerValidationResult {
  const errors: PlayerValidationErrors = {};

  const firstName = values.firstName.trim();
  const lastName = values.lastName.trim();
  const shirtRaw = values.shirtNumber.trim();
  const notes = values.notes.trim();

  if (!firstName) {
    errors.firstName = 'Vnesi ime igralca.';
  } else if (firstName.length > MAX_NAME_LENGTH) {
    errors.firstName = `Ime lahko vsebuje največ ${MAX_NAME_LENGTH} znakov.`;
  }

  if (!lastName) {
    errors.lastName = 'Vnesi priimek igralca.';
  } else if (lastName.length > MAX_NAME_LENGTH) {
    errors.lastName = `Priimek lahko vsebuje največ ${MAX_NAME_LENGTH} znakov.`;
  }

  if (!shirtRaw) {
    errors.shirtNumber = 'Vnesi številko dresa.';
  } else {
    const shirtNumber = parseShirtNumber(shirtRaw);
    if (shirtNumber === null || shirtNumber < 1 || shirtNumber > 99) {
      errors.shirtNumber = 'Številka dresa mora biti celo število med 1 in 99.';
    } else {
      const numberTaken = existingPlayers.some(
        (player) =>
          player.shirtNumber === shirtNumber && player.id !== editingPlayerId
      );
      if (numberTaken) {
        errors.shirtNumber = `Številka ${shirtNumber} je že zasedena pri drugem igralcu.`;
      }
    }
  }

  if (!VALID_POSITIONS.includes(values.position)) {
    errors.position = 'Izberi veljaven igralni položaj.';
  }

  if (notes.length > MAX_NOTES_LENGTH) {
    errors.notes = `Opombe lahko vsebujejo največ ${MAX_NOTES_LENGTH} znakov.`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
