import { useEffect, useRef, useState } from 'react';
import { BackHandler } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import {
  assignPlayerToBench,
  assignPlayerToSlotWithBench,
  createInitialBenchIds,
  createInitialLineup,
  DEFAULT_FORMATION,
  findFirstEmptySlotId,
  reassignLineupForFormation,
  removePlayerFromLineupAndBench,
  sanitizeBenchIds,
  swapPlayersWithBench,
} from './src/features/lineups/formations';
import { INITIAL_PLAYERS } from './src/features/players/constants';
import { RootStackParamList } from './src/navigation/types';
import { HomeScreen } from './src/screens/HomeScreen';
import { LineupsScreen } from './src/screens/LineupsScreen';
import { PlayersScreen } from './src/screens/PlayersScreen';
import { FormationId, LineupAssignments, Player } from './src/types/player';

interface LineupState {
  formationId: FormationId;
  lineup: LineupAssignments;
  benchIds: number[];
}

type NewPlayerDestination =
  | { type: 'pitch'; slotId: string }
  | { type: 'bench' };

function createInitialLineupState(): LineupState {
  const lineup = createInitialLineup(INITIAL_PLAYERS, DEFAULT_FORMATION);
  const benchIds = createInitialBenchIds(INITIAL_PLAYERS, lineup);
  return {
    formationId: DEFAULT_FORMATION,
    lineup,
    benchIds,
  };
}

export default function App() {
  const [currentScreen, setCurrentScreen] =
    useState<keyof RootStackParamList>('Home');
  const [players, setPlayers] = useState<Player[]>(INITIAL_PLAYERS);
  const [lineupState, setLineupState] = useState<LineupState>(
    createInitialLineupState
  );
  const nextPlayerIdRef = useRef(
    INITIAL_PLAYERS.reduce((max, player) => Math.max(max, player.id), 0) + 1
  );

  useEffect(() => {
    if (currentScreen === 'Home') {
      return;
    }

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        setCurrentScreen('Home');
        return true;
      }
    );

    return () => subscription.remove();
  }, [currentScreen]);

  function handleChangeFormation(nextFormationId: FormationId) {
    setLineupState((prev) => {
      const nextLineup = reassignLineupForFormation(
        prev.lineup,
        players,
        nextFormationId
      );
      return {
        formationId: nextFormationId,
        lineup: nextLineup,
        benchIds: sanitizeBenchIds(nextLineup, prev.benchIds, players),
      };
    });
  }

  function handleAddPlayer(
    data: Omit<Player, 'id'>,
    destination?: NewPlayerDestination
  ) {
    const newId = nextPlayerIdRef.current;
    nextPlayerIdRef.current += 1;
    const newPlayer: Player = { id: newId, ...data };

    setPlayers((prev) => [...prev, newPlayer]);

    if (destination?.type === 'pitch') {
      setLineupState((prev) => {
        const next = assignPlayerToSlotWithBench(
          prev.lineup,
          prev.benchIds,
          newPlayer.id,
          destination.slotId
        );
        return { ...prev, ...next };
      });
    } else if (destination?.type === 'bench') {
      setLineupState((prev) => {
        const next = assignPlayerToBench(
          prev.lineup,
          prev.benchIds,
          newPlayer.id
        );
        return { ...prev, ...next };
      });
    }
  }

  function handleUpdatePlayer(id: number, data: Omit<Player, 'id'>) {
    setPlayers((prev) =>
      prev.map((player) => (player.id === id ? { id, ...data } : player))
    );
  }

  function handleDeletePlayer(id: number) {
    setPlayers((prev) => prev.filter((player) => player.id !== id));
    setLineupState((prev) => {
      const next = removePlayerFromLineupAndBench(
        prev.lineup,
        prev.benchIds,
        id
      );
      return { ...prev, ...next };
    });
  }

  function handleMoveToBench(playerId: number) {
    setLineupState((prev) => {
      const next = assignPlayerToBench(prev.lineup, prev.benchIds, playerId);
      return { ...prev, ...next };
    });
  }

  function handlePlaceInSlot(playerId: number, slotId: string) {
    setLineupState((prev) => {
      const next = assignPlayerToSlotWithBench(
        prev.lineup,
        prev.benchIds,
        playerId,
        slotId
      );
      return { ...prev, ...next };
    });
  }

  function handleSwapPlayers(firstPlayerId: number, secondPlayerId: number) {
    setLineupState((prev) => {
      const next = swapPlayersWithBench(
        prev.lineup,
        prev.benchIds,
        firstPlayerId,
        secondPlayerId
      );
      return { ...prev, ...next };
    });
  }

  function handlePlaceOnEmptySlot(playerId: number) {
    const player = players.find((item) => item.id === playerId);
    setLineupState((prev) => {
      const emptySlotId = findFirstEmptySlotId(
        prev.lineup,
        prev.formationId,
        player?.position
      );
      if (!emptySlotId) {
        return prev;
      }
      const next = assignPlayerToSlotWithBench(
        prev.lineup,
        prev.benchIds,
        playerId,
        emptySlotId
      );
      return { ...prev, ...next };
    });
  }

  function handleRemoveFromLineup(playerId: number) {
    setLineupState((prev) => {
      const next = removePlayerFromLineupAndBench(
        prev.lineup,
        prev.benchIds,
        playerId
      );
      return { ...prev, ...next };
    });
  }

  return (
    <>
      <StatusBar style="light" />
      {currentScreen === 'Players' ? (
        <PlayersScreen
          players={players}
          formationId={lineupState.formationId}
          lineup={lineupState.lineup}
          benchIds={lineupState.benchIds}
          onBack={() => setCurrentScreen('Home')}
          onAddPlayer={(data) => handleAddPlayer(data)}
          onUpdatePlayer={handleUpdatePlayer}
          onDeletePlayer={handleDeletePlayer}
        />
      ) : currentScreen === 'Lineups' ? (
        <LineupsScreen
          players={players}
          formationId={lineupState.formationId}
          lineup={lineupState.lineup}
          benchIds={lineupState.benchIds}
          onBack={() => setCurrentScreen('Home')}
          onChangeFormation={handleChangeFormation}
          onAddPlayer={handleAddPlayer}
          onUpdatePlayer={handleUpdatePlayer}
          onDeletePlayer={handleDeletePlayer}
          onMoveToBench={handleMoveToBench}
          onPlaceInSlot={handlePlaceInSlot}
          onSwapPlayers={handleSwapPlayers}
          onPlaceOnEmptySlot={handlePlaceOnEmptySlot}
          onRemoveFromLineup={handleRemoveFromLineup}
        />
      ) : (
        <HomeScreen
          playerCount={players.length}
          formationId={lineupState.formationId}
          onOpenPlayers={() => setCurrentScreen('Players')}
          onOpenLineups={() => setCurrentScreen('Lineups')}
        />
      )}
    </>
  );
}
