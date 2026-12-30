import {
  FormationDefinition,
  FormationId,
  FormationSlot,
  LineupAssignments,
  Player,
  PlayerPosition,
} from '../../types/player';

export const DEFAULT_FORMATION: FormationId = '4-3-3';

export const FORMATIONS: FormationDefinition[] = [
  {
    id: '4-3-3',
    label: '4-3-3',
    slots: [
      { id: 'slot-0', label: 'VR', role: 'GOALKEEPER', x: 50, y: 88 },
      { id: 'slot-1', label: 'LB', role: 'DEFENDER', x: 14, y: 69 },
      { id: 'slot-2', label: 'CB', role: 'DEFENDER', x: 37, y: 72 },
      { id: 'slot-3', label: 'CB', role: 'DEFENDER', x: 63, y: 72 },
      { id: 'slot-4', label: 'RB', role: 'DEFENDER', x: 86, y: 69 },
      { id: 'slot-5', label: 'CM', role: 'MIDFIELDER', x: 22, y: 46 },
      { id: 'slot-6', label: 'DM', role: 'MIDFIELDER', x: 50, y: 52 },
      { id: 'slot-7', label: 'CM', role: 'MIDFIELDER', x: 78, y: 46 },
      { id: 'slot-8', label: 'LW', role: 'FORWARD', x: 18, y: 23 },
      { id: 'slot-9', label: 'ST', role: 'FORWARD', x: 50, y: 16 },
      { id: 'slot-10', label: 'RW', role: 'FORWARD', x: 82, y: 23 },
    ],
  },
  {
    id: '4-4-2',
    label: '4-4-2',
    slots: [
      { id: 'slot-0', label: 'VR', role: 'GOALKEEPER', x: 50, y: 88 },
      { id: 'slot-1', label: 'LB', role: 'DEFENDER', x: 14, y: 70 },
      { id: 'slot-2', label: 'CB', role: 'DEFENDER', x: 37, y: 72 },
      { id: 'slot-3', label: 'CB', role: 'DEFENDER', x: 63, y: 72 },
      { id: 'slot-4', label: 'RB', role: 'DEFENDER', x: 86, y: 70 },
      { id: 'slot-5', label: 'LM', role: 'MIDFIELDER', x: 14, y: 45 },
      { id: 'slot-6', label: 'CM', role: 'MIDFIELDER', x: 38, y: 48 },
      { id: 'slot-7', label: 'CM', role: 'MIDFIELDER', x: 62, y: 48 },
      { id: 'slot-8', label: 'RM', role: 'MIDFIELDER', x: 86, y: 45 },
      { id: 'slot-9', label: 'ST', role: 'FORWARD', x: 35, y: 19 },
      { id: 'slot-10', label: 'ST', role: 'FORWARD', x: 65, y: 19 },
    ],
  },
  {
    id: '4-2-3-1',
    label: '4-2-3-1',
    slots: [
      { id: 'slot-0', label: 'VR', role: 'GOALKEEPER', x: 50, y: 88 },
      { id: 'slot-1', label: 'LB', role: 'DEFENDER', x: 14, y: 71 },
      { id: 'slot-2', label: 'CB', role: 'DEFENDER', x: 37, y: 73 },
      { id: 'slot-3', label: 'CB', role: 'DEFENDER', x: 63, y: 73 },
      { id: 'slot-4', label: 'RB', role: 'DEFENDER', x: 86, y: 71 },
      { id: 'slot-5', label: 'DM', role: 'MIDFIELDER', x: 34, y: 55 },
      { id: 'slot-6', label: 'DM', role: 'MIDFIELDER', x: 66, y: 55 },
      { id: 'slot-7', label: 'LM', role: 'MIDFIELDER', x: 17, y: 34 },
      { id: 'slot-8', label: 'AM', role: 'MIDFIELDER', x: 50, y: 36 },
      { id: 'slot-9', label: 'RM', role: 'MIDFIELDER', x: 83, y: 34 },
      { id: 'slot-10', label: 'ST', role: 'FORWARD', x: 50, y: 16 },
    ],
  },
  {
    id: '3-5-2',
    label: '3-5-2',
    slots: [
      { id: 'slot-0', label: 'VR', role: 'GOALKEEPER', x: 50, y: 88 },
      { id: 'slot-1', label: 'CB', role: 'DEFENDER', x: 24, y: 71 },
      { id: 'slot-2', label: 'CB', role: 'DEFENDER', x: 50, y: 73 },
      { id: 'slot-3', label: 'CB', role: 'DEFENDER', x: 76, y: 71 },
      { id: 'slot-4', label: 'WB', role: 'MIDFIELDER', x: 12, y: 45 },
      { id: 'slot-5', label: 'CM', role: 'MIDFIELDER', x: 31, y: 54 },
      { id: 'slot-6', label: 'DM', role: 'MIDFIELDER', x: 50, y: 46 },
      { id: 'slot-7', label: 'CM', role: 'MIDFIELDER', x: 69, y: 54 },
      { id: 'slot-8', label: 'WB', role: 'MIDFIELDER', x: 88, y: 45 },
      { id: 'slot-9', label: 'ST', role: 'FORWARD', x: 35, y: 19 },
      { id: 'slot-10', label: 'ST', role: 'FORWARD', x: 65, y: 19 },
    ],
  },
  {
    id: '3-4-3',
    label: '3-4-3',
    slots: [
      { id: 'slot-0', label: 'VR', role: 'GOALKEEPER', x: 50, y: 88 },
      { id: 'slot-1', label: 'CB', role: 'DEFENDER', x: 24, y: 70 },
      { id: 'slot-2', label: 'CB', role: 'DEFENDER', x: 50, y: 72 },
      { id: 'slot-3', label: 'CB', role: 'DEFENDER', x: 76, y: 70 },
      { id: 'slot-4', label: 'LM', role: 'MIDFIELDER', x: 14, y: 46 },
      { id: 'slot-5', label: 'CM', role: 'MIDFIELDER', x: 38, y: 49 },
      { id: 'slot-6', label: 'CM', role: 'MIDFIELDER', x: 62, y: 49 },
      { id: 'slot-7', label: 'RM', role: 'MIDFIELDER', x: 86, y: 46 },
      { id: 'slot-8', label: 'LW', role: 'FORWARD', x: 18, y: 22 },
      { id: 'slot-9', label: 'ST', role: 'FORWARD', x: 50, y: 16 },
      { id: 'slot-10', label: 'RW', role: 'FORWARD', x: 82, y: 22 },
    ],
  },
  {
    id: '3-4-2-1',
    label: '3-4-2-1',
    slots: [
      { id: 'slot-0', label: 'VR', role: 'GOALKEEPER', x: 50, y: 88 },
      { id: 'slot-1', label: 'CB', role: 'DEFENDER', x: 24, y: 71 },
      { id: 'slot-2', label: 'CB', role: 'DEFENDER', x: 50, y: 73 },
      { id: 'slot-3', label: 'CB', role: 'DEFENDER', x: 76, y: 71 },
      { id: 'slot-4', label: 'LM', role: 'MIDFIELDER', x: 13, y: 52 },
      { id: 'slot-5', label: 'CM', role: 'MIDFIELDER', x: 37, y: 54 },
      { id: 'slot-6', label: 'CM', role: 'MIDFIELDER', x: 63, y: 54 },
      { id: 'slot-7', label: 'RM', role: 'MIDFIELDER', x: 87, y: 52 },
      { id: 'slot-8', label: 'AM', role: 'MIDFIELDER', x: 33, y: 33 },
      { id: 'slot-9', label: 'AM', role: 'MIDFIELDER', x: 67, y: 33 },
      { id: 'slot-10', label: 'ST', role: 'FORWARD', x: 50, y: 16 },
    ],
  },
];

const POSITION_DISTANCE: Record<PlayerPosition, Record<PlayerPosition, number>> = {
  GOALKEEPER: { GOALKEEPER: 0, DEFENDER: 3, MIDFIELDER: 4, FORWARD: 5 },
  DEFENDER: { GOALKEEPER: 3, DEFENDER: 0, MIDFIELDER: 1, FORWARD: 2 },
  MIDFIELDER: { GOALKEEPER: 4, DEFENDER: 1, MIDFIELDER: 0, FORWARD: 1 },
  FORWARD: { GOALKEEPER: 5, DEFENDER: 2, MIDFIELDER: 1, FORWARD: 0 },
};

export function getFormation(formationId: FormationId): FormationDefinition {
  return (
    FORMATIONS.find((formation) => formation.id === formationId) ?? FORMATIONS[0]
  );
}

export function createEmptyLineup(formationId: FormationId): LineupAssignments {
  const formation = getFormation(formationId);
  const lineup: LineupAssignments = {};
  for (const slot of formation.slots) {
    lineup[slot.id] = null;
  }
  return lineup;
}

/**
 * Assigns players into formation slots by matching position roles first,
 * keeping the goalkeeper in the GK slot and never duplicating any player.
 */
function assignPlayersToSlots(
  slots: FormationSlot[],
  candidates: Player[]
): LineupAssignments {
  const lineup: LineupAssignments = {};
  for (const slot of slots) {
    lineup[slot.id] = null;
  }

  const remaining = [...candidates];
  const gkSlot = slots.find((slot) => slot.role === 'GOALKEEPER');
  if (gkSlot) {
    const gkIndex = remaining.findIndex(
      (player) => player.position === 'GOALKEEPER'
    );
    if (gkIndex !== -1) {
      const [gk] = remaining.splice(gkIndex, 1);
      lineup[gkSlot.id] = gk.id;
    }
  }

  const unfilledOutfieldSlots = slots.filter(
    (slot) => lineup[slot.id] === null && slot.role !== 'GOALKEEPER'
  );

  // Pass 1: exact role match
  for (const slot of unfilledOutfieldSlots) {
    const exactIndex = remaining.findIndex(
      (player) => player.position === slot.role
    );
    if (exactIndex !== -1) {
      const [player] = remaining.splice(exactIndex, 1);
      lineup[slot.id] = player.id;
    }
  }

  // Pass 2: closest role match for any remaining empty outfield slots
  for (const slot of unfilledOutfieldSlots) {
    if (lineup[slot.id] !== null || remaining.length === 0) {
      continue;
    }

    let bestIndex = 0;
    let bestDistance = POSITION_DISTANCE[slot.role][remaining[0].position];

    for (let i = 1; i < remaining.length; i += 1) {
      const distance = POSITION_DISTANCE[slot.role][remaining[i].position];
      if (distance < bestDistance) {
        bestDistance = distance;
        bestIndex = i;
      }
    }

    const [player] = remaining.splice(bestIndex, 1);
    lineup[slot.id] = player.id;
  }

  // Pass 3: if GK slot is still empty and a player remains, put them in GK
  if (gkSlot && lineup[gkSlot.id] === null && remaining.length > 0) {
    const [player] = remaining.splice(0, 1);
    lineup[gkSlot.id] = player.id;
  }

  return lineup;
}

export function createInitialLineup(
  players: Player[],
  formationId: FormationId
): LineupAssignments {
  const formation = getFormation(formationId);
  return assignPlayersToSlots(formation.slots, players);
}

/**
 * Re-arranges current starting XI players when switching formations.
 * Preserves who is on the pitch vs bench, keeps GK in goal, and prevents duplicates.
 */
export function reassignLineupForFormation(
  currentLineup: LineupAssignments,
  players: Player[],
  nextFormationId: FormationId
): LineupAssignments {
  const nextFormation = getFormation(nextFormationId);
  const playerMap = new Map(players.map((player) => [player.id, player]));

  const starterIds = new Set<number>();
  const currentStarters: Player[] = [];
  for (const playerId of Object.values(currentLineup)) {
    if (playerId !== null && !starterIds.has(playerId)) {
      const player = playerMap.get(playerId);
      if (player) {
        starterIds.add(playerId);
        currentStarters.push(player);
      }
    }
  }

  return assignPlayersToSlots(nextFormation.slots, currentStarters);
}

export function findSlotIdByPlayerId(
  lineup: LineupAssignments,
  playerId: number
): string | null {
  for (const [slotId, assignedId] of Object.entries(lineup)) {
    if (assignedId === playerId) {
      return slotId;
    }
  }
  return null;
}

export function findFirstEmptySlotId(
  lineup: LineupAssignments,
  formationId: FormationId,
  preferredPosition?: PlayerPosition
): string | null {
  const formation = getFormation(formationId);
  const emptySlots = formation.slots.filter((slot) => lineup[slot.id] === null);
  if (emptySlots.length === 0) {
    return null;
  }

  if (preferredPosition) {
    const exact = emptySlots.find((slot) => slot.role === preferredPosition);
    if (exact) {
      return exact.id;
    }
  }

  return emptySlots[0].id;
}

export function movePlayerToSlot(
  lineup: LineupAssignments,
  playerId: number,
  targetSlotId: string
): LineupAssignments {
  const next: LineupAssignments = { ...lineup };
  const sourceSlotId = findSlotIdByPlayerId(next, playerId);
  const displacedPlayerId = next[targetSlotId] ?? null;

  if (sourceSlotId === targetSlotId) {
    return next;
  }

  if (sourceSlotId !== null) {
    // Both players were on the pitch -> swap their positions
    next[sourceSlotId] = displacedPlayerId;
    next[targetSlotId] = playerId;
  } else {
    // Moving player from bench into target slot (displaced player goes to bench)
    next[targetSlotId] = playerId;
  }

  return next;
}

export function swapPitchAndBenchPlayers(
  lineup: LineupAssignments,
  firstPlayerId: number,
  secondPlayerId: number
): LineupAssignments {
  if (firstPlayerId === secondPlayerId) {
    return lineup;
  }

  const firstSlot = findSlotIdByPlayerId(lineup, firstPlayerId);
  const secondSlot = findSlotIdByPlayerId(lineup, secondPlayerId);
  const next: LineupAssignments = { ...lineup };

  if (firstSlot !== null && secondSlot !== null) {
    next[firstSlot] = secondPlayerId;
    next[secondSlot] = firstPlayerId;
  } else if (firstSlot !== null && secondSlot === null) {
    next[firstSlot] = secondPlayerId;
  } else if (firstSlot === null && secondSlot !== null) {
    next[secondSlot] = firstPlayerId;
  }

  return next;
}

export function removePlayerFromPitch(
  lineup: LineupAssignments,
  playerId: number
): LineupAssignments {
  const sourceSlotId = findSlotIdByPlayerId(lineup, playerId);
  if (sourceSlotId === null) {
    return lineup;
  }

  return {
    ...lineup,
    [sourceSlotId]: null,
  };
}

export function getPitchPlayerIdSet(lineup: LineupAssignments): Set<number> {
  const ids = new Set<number>();
  for (const playerId of Object.values(lineup)) {
    if (playerId !== null) {
      ids.add(playerId);
    }
  }
  return ids;
}

export function createInitialBenchIds(
  players: Player[],
  lineup: LineupAssignments
): number[] {
  const starterIds = getPitchPlayerIdSet(lineup);
  return players
    .filter((player) => !starterIds.has(player.id))
    .map((player) => player.id);
}

/**
 * Ensures benchIds contain only valid existing players who are not on the pitch,
 * with no duplicate entries.
 */
export function sanitizeBenchIds(
  lineup: LineupAssignments,
  benchIds: number[],
  players: Player[]
): number[] {
  const validPlayerIds = new Set(players.map((player) => player.id));
  const starterIds = getPitchPlayerIdSet(lineup);
  const seen = new Set<number>();
  const sanitized: number[] = [];

  for (const id of benchIds) {
    if (validPlayerIds.has(id) && !starterIds.has(id) && !seen.has(id)) {
      seen.add(id);
      sanitized.push(id);
    }
  }

  return sanitized;
}

/**
 * Places a player (pitch, bench, or unassigned) into targetSlotId without
 * duplicating them across the pitch or bench.
 */
export function assignPlayerToSlotWithBench(
  lineup: LineupAssignments,
  benchIds: number[],
  playerId: number,
  targetSlotId: string
): { lineup: LineupAssignments; benchIds: number[] } {
  const sourceSlotId = findSlotIdByPlayerId(lineup, playerId);
  if (sourceSlotId === targetSlotId) {
    return {
      lineup,
      benchIds: benchIds.filter((id) => id !== playerId),
    };
  }

  const nextLineup: LineupAssignments = { ...lineup };
  const displacedPlayerId = nextLineup[targetSlotId] ?? null;
  let nextBenchIds = benchIds.filter((id) => id !== playerId);

  if (sourceSlotId !== null) {
    // Player already on pitch -> swap positions on pitch
    nextLineup[sourceSlotId] = displacedPlayerId;
    nextLineup[targetSlotId] = playerId;
    if (displacedPlayerId !== null) {
      nextBenchIds = nextBenchIds.filter((id) => id !== displacedPlayerId);
    }
  } else {
    // Player from bench or unassigned -> move into target slot; displaced goes to bench
    nextLineup[targetSlotId] = playerId;
    if (
      displacedPlayerId !== null &&
      displacedPlayerId !== playerId &&
      !nextBenchIds.includes(displacedPlayerId)
    ) {
      nextBenchIds = [...nextBenchIds, displacedPlayerId];
    }
  }

  return { lineup: nextLineup, benchIds: nextBenchIds };
}

/**
 * Moves a player from the pitch (or unassigned pool) onto the bench without duplicates.
 */
export function assignPlayerToBench(
  lineup: LineupAssignments,
  benchIds: number[],
  playerId: number
): { lineup: LineupAssignments; benchIds: number[] } {
  const nextLineup = removePlayerFromPitch(lineup, playerId);
  const nextBenchIds = benchIds.includes(playerId)
    ? benchIds
    : [...benchIds, playerId];

  return { lineup: nextLineup, benchIds: nextBenchIds };
}

/**
 * Swaps two players across pitch and/or bench while preserving order and preventing duplicates.
 */
export function swapPlayersWithBench(
  lineup: LineupAssignments,
  benchIds: number[],
  firstPlayerId: number,
  secondPlayerId: number
): { lineup: LineupAssignments; benchIds: number[] } {
  if (firstPlayerId === secondPlayerId) {
    return { lineup, benchIds };
  }

  const firstSlot = findSlotIdByPlayerId(lineup, firstPlayerId);
  const secondSlot = findSlotIdByPlayerId(lineup, secondPlayerId);
  const firstBenchIndex = benchIds.indexOf(firstPlayerId);
  const secondBenchIndex = benchIds.indexOf(secondPlayerId);

  const nextLineup: LineupAssignments = { ...lineup };
  let nextBenchIds = [...benchIds];

  if (firstSlot !== null && secondSlot !== null) {
    nextLineup[firstSlot] = secondPlayerId;
    nextLineup[secondSlot] = firstPlayerId;
  } else if (firstSlot !== null && secondSlot === null) {
    nextLineup[firstSlot] = secondPlayerId;
    if (secondBenchIndex !== -1) {
      nextBenchIds[secondBenchIndex] = firstPlayerId;
    } else if (!nextBenchIds.includes(firstPlayerId)) {
      nextBenchIds.push(firstPlayerId);
    }
  } else if (firstSlot === null && secondSlot !== null) {
    nextLineup[secondSlot] = firstPlayerId;
    if (firstBenchIndex !== -1) {
      nextBenchIds[firstBenchIndex] = secondPlayerId;
    } else if (!nextBenchIds.includes(secondPlayerId)) {
      nextBenchIds.push(secondPlayerId);
    }
  } else if (firstBenchIndex !== -1 && secondBenchIndex !== -1) {
    nextBenchIds[firstBenchIndex] = secondPlayerId;
    nextBenchIds[secondBenchIndex] = firstPlayerId;
  } else if (firstBenchIndex !== -1) {
    nextBenchIds[firstBenchIndex] = secondPlayerId;
  } else if (secondBenchIndex !== -1) {
    nextBenchIds[secondBenchIndex] = firstPlayerId;
  }

  // Ensure uniqueness defensively
  nextBenchIds = nextBenchIds.filter(
    (id, index, arr) =>
      arr.indexOf(id) === index &&
      id !== nextLineup[firstSlot ?? ''] &&
      id !== nextLineup[secondSlot ?? '']
  );

  return { lineup: nextLineup, benchIds: nextBenchIds };
}

/**
 * Removes a player from both the pitch and bench while keeping them in the squad roster.
 */
export function removePlayerFromLineupAndBench(
  lineup: LineupAssignments,
  benchIds: number[],
  playerId: number
): { lineup: LineupAssignments; benchIds: number[] } {
  return {
    lineup: removePlayerFromPitch(lineup, playerId),
    benchIds: benchIds.filter((id) => id !== playerId),
  };
}
