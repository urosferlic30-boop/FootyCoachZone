import { useEffect, useState } from 'react';
import { BackHandler } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { INITIAL_PLAYERS } from './src/features/players/constants';
import {
  createInitialLineup,
  DEFAULT_FORMATION,
  findFirstEmptySlotId,
  movePlayerToSlot,
  reassignLineupForFormation,
  removePlayerFromPitch,
  swapPitchAndBenchPlayers,
} from './src/features/players/formations';
import { RootStackParamList } from './src/navigation/types';
import { HomeScreen } from './src/screens/HomeScreen';
import { PlayersScreen } from './src/screens/PlayersScreen';
import { FormationId, LineupAssignments, Player } from './src/types/player';

export default function App() {
  const [currentScreen, setCurrentScreen] =
    useState<keyof RootStackParamList>('Home');
  const [players, setPlayers] = useState<Player[]>(INITIAL_PLAYERS);
  const [formationId, setFormationId] =
    useState<FormationId>(DEFAULT_FORMATION);
  const [lineup, setLineup] = useState<LineupAssignments>(() =>
    createInitialLineup(INITIAL_PLAYERS, DEFAULT_FORMATION)
  );

  useEffect(() => {
    if (currentScreen !== 'Players') {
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
    setLineup((prev) =>
      reassignLineupForFormation(prev, players, nextFormationId)
    );
    setFormationId(nextFormationId);
  }

  function handleAddPlayer(
    data: Omit<Player, 'id'>,
    targetSlotId?: string | null
  ) {
    const maxId = players.reduce((max, player) => Math.max(max, player.id), 0);
    const newPlayer: Player = { id: maxId + 1, ...data };

    setPlayers((prev) => [...prev, newPlayer]);

    if (targetSlotId) {
      setLineup((prev) => ({
        ...prev,
        [targetSlotId]: newPlayer.id,
      }));
    }
  }

  function handleUpdatePlayer(id: number, data: Omit<Player, 'id'>) {
    setPlayers((prev) =>
      prev.map((player) => (player.id === id ? { id, ...data } : player))
    );
  }

  function handleDeletePlayer(id: number) {
    setPlayers((prev) => prev.filter((player) => player.id !== id));
    setLineup((prev) => removePlayerFromPitch(prev, id));
  }

  function handleMoveToBench(playerId: number) {
    setLineup((prev) => removePlayerFromPitch(prev, playerId));
  }

  function handlePlaceInSlot(playerId: number, slotId: string) {
    setLineup((prev) => movePlayerToSlot(prev, playerId, slotId));
  }

  function handleSwapPlayers(firstPlayerId: number, secondPlayerId: number) {
    setLineup((prev) =>
      swapPitchAndBenchPlayers(prev, firstPlayerId, secondPlayerId)
    );
  }

  function handlePlaceOnEmptySlot(playerId: number) {
    const player = players.find((item) => item.id === playerId);
    const emptySlotId = findFirstEmptySlotId(
      lineup,
      formationId,
      player?.position
    );
    if (!emptySlotId) {
      return;
    }
    setLineup((prev) => movePlayerToSlot(prev, playerId, emptySlotId));
  }

  return (
    <>
      <StatusBar style="light" />
      {currentScreen === 'Players' ? (
        <PlayersScreen
          players={players}
          formationId={formationId}
          lineup={lineup}
          onBack={() => setCurrentScreen('Home')}
          onChangeFormation={handleChangeFormation}
          onAddPlayer={handleAddPlayer}
          onUpdatePlayer={handleUpdatePlayer}
          onDeletePlayer={handleDeletePlayer}
          onMoveToBench={handleMoveToBench}
          onPlaceInSlot={handlePlaceInSlot}
          onSwapPlayers={handleSwapPlayers}
          onPlaceOnEmptySlot={handlePlaceOnEmptySlot}
        />
      ) : (
        <HomeScreen
          playerCount={players.length}
          onOpenPlayers={() => setCurrentScreen('Players')}
        />
      )}
    </>
  );
}
