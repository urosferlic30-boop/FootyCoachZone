import { useEffect, useState } from 'react';
import { BackHandler } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { INITIAL_PLAYERS } from './src/features/players/constants';
import { RootStackParamList } from './src/navigation/types';
import { HomeScreen } from './src/screens/HomeScreen';
import { PlayersScreen } from './src/screens/PlayersScreen';
import { Player } from './src/types/player';

export default function App() {
  const [currentScreen, setCurrentScreen] =
    useState<keyof RootStackParamList>('Home');
  const [players, setPlayers] = useState<Player[]>(INITIAL_PLAYERS);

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

  function handleAddPlayer(data: Omit<Player, 'id'>) {
    setPlayers((prev) => {
      const maxId = prev.reduce((max, player) => Math.max(max, player.id), 0);
      return [...prev, { id: maxId + 1, ...data }];
    });
  }

  function handleUpdatePlayer(id: number, data: Omit<Player, 'id'>) {
    setPlayers((prev) =>
      prev.map((player) => (player.id === id ? { id, ...data } : player))
    );
  }

  function handleDeletePlayer(id: number) {
    setPlayers((prev) => prev.filter((player) => player.id !== id));
  }

  return (
    <>
      <StatusBar style="light" />
      {currentScreen === 'Players' ? (
        <PlayersScreen
          players={players}
          onBack={() => setCurrentScreen('Home')}
          onAddPlayer={handleAddPlayer}
          onUpdatePlayer={handleUpdatePlayer}
          onDeletePlayer={handleDeletePlayer}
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
