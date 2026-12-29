import { Player, PlayerPosition } from '../../types/player';

export interface PositionOption {
  value: PlayerPosition;
  label: string;
  shortLabel: string;
  badgeBackground: string;
  badgeText: string;
}

export const PLAYER_POSITIONS: PositionOption[] = [
  {
    value: 'GOALKEEPER',
    label: 'Vratar',
    shortLabel: 'VR',
    badgeBackground: '#FEF3C7',
    badgeText: '#92400E',
  },
  {
    value: 'DEFENDER',
    label: 'Branilec',
    shortLabel: 'BR',
    badgeBackground: '#DBEAFE',
    badgeText: '#1E40AF',
  },
  {
    value: 'MIDFIELDER',
    label: 'Vezist',
    shortLabel: 'VE',
    badgeBackground: '#DCFCE7',
    badgeText: '#166534',
  },
  {
    value: 'FORWARD',
    label: 'Napadalec',
    shortLabel: 'NA',
    badgeBackground: '#FEE2E2',
    badgeText: '#991B1B',
  },
];

export function getPositionOption(position: PlayerPosition): PositionOption {
  return (
    PLAYER_POSITIONS.find((option) => option.value === position) ??
    PLAYER_POSITIONS[2]
  );
}

export function formatPlayerCount(count: number): string {
  const mod100 = count % 100;
  if (mod100 === 1) {
    return `${count} igralec`;
  }
  if (mod100 === 2) {
    return `${count} igralca`;
  }
  if (mod100 === 3 || mod100 === 4) {
    return `${count} igralci`;
  }
  return `${count} igralcev`;
}

export const INITIAL_PLAYERS: Player[] = [
  {
    id: 1,
    firstName: 'Jan',
    lastName: 'Kovač',
    shirtNumber: 1,
    position: 'GOALKEEPER',
    notes: 'Kapetan ekipe, dober pri igri z nogo.',
  },
  {
    id: 2,
    firstName: 'Luka',
    lastName: 'Zupan',
    shirtNumber: 4,
    position: 'DEFENDER',
    notes: 'Osrednji branilec, močan v skoku.',
  },
  {
    id: 3,
    firstName: 'Marko',
    lastName: 'Mlakar',
    shirtNumber: 5,
    position: 'DEFENDER',
    notes: 'Zanesljiv na desnem boku.',
  },
  {
    id: 4,
    firstName: 'Žan',
    lastName: 'Horvat',
    shirtNumber: 8,
    position: 'MIDFIELDER',
    notes: 'Organizator igre v sredini.',
  },
  {
    id: 5,
    firstName: 'Nejc',
    lastName: 'Novak',
    shirtNumber: 10,
    position: 'MIDFIELDER',
    notes: 'Izvajalec prostih strelov in kotov.',
  },
  {
    id: 6,
    firstName: 'Matic',
    lastName: 'Vidmar',
    shirtNumber: 9,
    position: 'FORWARD',
    notes: 'Hiter napadalec, dober v protinapadih.',
  },
];
