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

export function getShortPlayerName(player: Player): string {
  const lastName = player.lastName.trim();
  if (lastName.length <= 10) {
    return lastName;
  }
  return `${lastName.slice(0, 9)}…`;
}

export const INITIAL_PLAYERS: Player[] = [
  // Začetna enajsterica (11 igralcev)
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
    firstName: 'Rok',
    lastName: 'Petrovič',
    shirtNumber: 2,
    position: 'DEFENDER',
    notes: 'Hiter levi bočni branilec.',
  },
  {
    id: 3,
    firstName: 'Luka',
    lastName: 'Zupan',
    shirtNumber: 4,
    position: 'DEFENDER',
    notes: 'Osrednji branilec, močan v skoku.',
  },
  {
    id: 4,
    firstName: 'Marko',
    lastName: 'Mlakar',
    shirtNumber: 5,
    position: 'DEFENDER',
    notes: 'Zanesljiv v dvobojih in pri izbijanju.',
  },
  {
    id: 5,
    firstName: 'Timotej',
    lastName: 'Krajnc',
    shirtNumber: 3,
    position: 'DEFENDER',
    notes: 'Desni bočni branilec, aktiven v napadu.',
  },
  {
    id: 6,
    firstName: 'David',
    lastName: 'Golob',
    shirtNumber: 6,
    position: 'MIDFIELDER',
    notes: 'Zadnji vezni igralec, skrbi za ravnotežje.',
  },
  {
    id: 7,
    firstName: 'Žan',
    lastName: 'Horvat',
    shirtNumber: 8,
    position: 'MIDFIELDER',
    notes: 'Organizator igre v sredini.',
  },
  {
    id: 8,
    firstName: 'Nejc',
    lastName: 'Novak',
    shirtNumber: 10,
    position: 'MIDFIELDER',
    notes: 'Izvajalec prostih strelov in kotov.',
  },
  {
    id: 9,
    firstName: 'Aljaž',
    lastName: 'Kos',
    shirtNumber: 7,
    position: 'FORWARD',
    notes: 'Prodoren levi krilni napadalec.',
  },
  {
    id: 10,
    firstName: 'Matic',
    lastName: 'Vidmar',
    shirtNumber: 9,
    position: 'FORWARD',
    notes: 'Osrednji napadalec, dober v protinapadih.',
  },
  {
    id: 11,
    firstName: 'Klemen',
    lastName: 'Božič',
    shirtNumber: 11,
    position: 'FORWARD',
    notes: 'Levičar na desnem krilu.',
  },
  // Rezervni igralci (KLUPA)
  {
    id: 12,
    firstName: 'Gašper',
    lastName: 'Bizjak',
    shirtNumber: 12,
    position: 'GOALKEEPER',
    notes: 'Rezervni vratar, zanesljiv na črti.',
  },
  {
    id: 13,
    firstName: 'Tomaž',
    lastName: 'Hribar',
    shirtNumber: 15,
    position: 'DEFENDER',
    notes: 'Univerzalni branilec.',
  },
  {
    id: 14,
    firstName: 'Matej',
    lastName: 'Potočnik',
    shirtNumber: 14,
    position: 'MIDFIELDER',
    notes: 'Dober v presingu in podajah v globino.',
  },
  {
    id: 15,
    firstName: 'Anže',
    lastName: 'Korošec',
    shirtNumber: 16,
    position: 'MIDFIELDER',
    notes: 'Energija s klopi za sredino igrišča.',
  },
  {
    id: 16,
    firstName: 'Vid',
    lastName: 'Zajc',
    shirtNumber: 19,
    position: 'FORWARD',
    notes: 'Hiter napadalec za zaključke tekem.',
  },
];
