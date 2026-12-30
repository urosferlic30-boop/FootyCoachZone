import { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StatusBar as NativeStatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { PlayerCard } from '../components/PlayerCard';
import { PlayerFormModal } from '../components/PlayerFormModal';
import {
  findSlotIdByPlayerId,
  getFormation,
} from '../features/lineups/formations';
import {
  formatPlayerCount,
  PLAYER_POSITIONS,
} from '../features/players/constants';
import {
  FormationId,
  LineupAssignments,
  Player,
  PlayerLineupStatus,
  PlayerPosition,
} from '../types/player';
import { colors, radii, spacing } from '../utils/theme';

interface PlayersScreenProps {
  players: Player[];
  formationId: FormationId;
  lineup: LineupAssignments;
  benchIds: number[];
  onBack: () => void;
  onAddPlayer: (data: Omit<Player, 'id'>) => void;
  onUpdatePlayer: (id: number, data: Omit<Player, 'id'>) => void;
  onDeletePlayer: (id: number) => void;
}

type PositionFilter = 'ALL' | PlayerPosition;

const TOP_INSET =
  Platform.OS === 'android' ? (NativeStatusBar.currentHeight ?? 24) : 48;

export function PlayersScreen({
  players,
  formationId,
  lineup,
  benchIds,
  onBack,
  onAddPlayer,
  onUpdatePlayer,
  onDeletePlayer,
}: PlayersScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState<PositionFilter>('ALL');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);

  const activeFormation = useMemo(
    () => getFormation(formationId),
    [formationId]
  );

  const slotLabelMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const slot of activeFormation.slots) {
      map.set(slot.id, slot.label);
    }
    return map;
  }, [activeFormation]);

  const benchIdSet = useMemo(() => new Set(benchIds), [benchIds]);

  const playerStatusMap = useMemo(() => {
    const map = new Map<
      number,
      { status: PlayerLineupStatus; slotLabel: string | null }
    >();
    for (const player of players) {
      const slotId = findSlotIdByPlayerId(lineup, player.id);
      if (slotId !== null) {
        map.set(player.id, {
          status: 'pitch',
          slotLabel: slotLabelMap.get(slotId) ?? null,
        });
      } else if (benchIdSet.has(player.id)) {
        map.set(player.id, { status: 'bench', slotLabel: null });
      } else {
        map.set(player.id, { status: 'unassigned', slotLabel: null });
      }
    }
    return map;
  }, [players, lineup, benchIdSet, slotLabelMap]);

  const sortedAndFilteredPlayers = useMemo(() => {
    const filtered =
      selectedFilter === 'ALL'
        ? players
        : players.filter((player) => player.position === selectedFilter);

    return [...filtered].sort((a, b) => a.shirtNumber - b.shirtNumber);
  }, [players, selectedFilter]);

  const positionCounts = useMemo(() => {
    const counts: Record<PlayerPosition, number> = {
      GOALKEEPER: 0,
      DEFENDER: 0,
      MIDFIELDER: 0,
      FORWARD: 0,
    };

    for (const player of players) {
      counts[player.position] += 1;
    }

    return counts;
  }, [players]);

  const editingStatusInfo =
    editingPlayer !== null
      ? (playerStatusMap.get(editingPlayer.id) ?? null)
      : null;

  function openAddModal() {
    setEditingPlayer(null);
    setModalVisible(true);
  }

  function openEditModal(player: Player) {
    setEditingPlayer(player);
    setModalVisible(true);
  }

  function closeModal() {
    setModalVisible(false);
    setEditingPlayer(null);
  }

  function handleSave(data: Omit<Player, 'id'>) {
    if (editingPlayer) {
      onUpdatePlayer(editingPlayer.id, data);
    } else {
      onAddPlayer(data);
    }
    closeModal();
  }

  function handleDeletePress(player: Player) {
    Alert.alert(
      'Brisanje igralca',
      `Ali res želiš odstraniti igralca ${player.firstName} ${player.lastName} (#${player.shirtNumber})?`,
      [
        { text: 'Prekliči', style: 'cancel' },
        {
          text: 'Izbriši',
          style: 'destructive',
          onPress: () => onDeletePlayer(player.id),
        },
      ]
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.pitchLineVertical} />
        <View style={styles.pitchCircle} />

        <View style={styles.topBar}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Nazaj na začetni zaslon"
            onPress={onBack}
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.backButtonText}>← Nazaj</Text>
          </Pressable>

          <View style={styles.countPill}>
            <Text style={styles.countPillText}>
              {formatPlayerCount(players.length)}
            </Text>
          </View>
        </View>

        <View style={styles.headerBody}>
          <Text style={styles.title}>Igralci</Text>
          <Text style={styles.subtitle}>
            Pregled ekipe, dodajanje novih igralcev ter urejanje številk in
            položajev.
          </Text>
        </View>

        <View style={styles.statsRow}>
          {PLAYER_POSITIONS.map((option) => (
            <View key={option.value} style={styles.statChip}>
              <Text style={styles.statValue}>
                {positionCounts[option.value]}
              </Text>
              <Text style={styles.statLabel}>{option.shortLabel}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.toolbar}>
        <Pressable
          accessibilityRole="button"
          onPress={openAddModal}
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.addButtonText}>+ Dodaj igralca</Text>
        </Pressable>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: selectedFilter === 'ALL' }}
            onPress={() => setSelectedFilter('ALL')}
            style={[
              styles.filterChip,
              selectedFilter === 'ALL' && styles.filterChipActive,
            ]}
          >
            <Text
              style={[
                styles.filterChipText,
                selectedFilter === 'ALL' && styles.filterChipTextActive,
              ]}
            >
              Vsi ({players.length})
            </Text>
          </Pressable>

          {PLAYER_POSITIONS.map((option) => {
            const isSelected = selectedFilter === option.value;
            return (
              <Pressable
                key={option.value}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                onPress={() => setSelectedFilter(option.value)}
                style={[
                  styles.filterChip,
                  isSelected && styles.filterChipActive,
                ]}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    isSelected && styles.filterChipTextActive,
                  ]}
                >
                  {option.label} ({positionCounts[option.value]})
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={sortedAndFilteredPlayers}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const statusInfo = playerStatusMap.get(item.id);
          return (
            <PlayerCard
              player={item}
              lineupStatus={statusInfo?.status}
              lineupSlotLabel={statusInfo?.slotLabel ?? null}
              onEdit={openEditModal}
              onDelete={handleDeletePress}
            />
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>
              {players.length === 0
                ? 'V ekipi še ni igralcev'
                : 'Na tem položaju ni igralcev'}
            </Text>
            <Text style={styles.emptyDescription}>
              {players.length === 0
                ? 'Klikni »+ Dodaj igralca« in dodaj prvega igralca v seznam.'
                : 'Izberi drug filter ali dodaj novega igralca na ta položaj.'}
            </Text>
          </View>
        }
        ListFooterComponent={
          <View style={styles.footerNotice}>
            <Text style={styles.footerNoticeText}>
              Spremembe podatkov se samodejno odražajo tudi v modulu Postave.
              Podatki so začasno shranjeni v pomnilniku (React useState).
            </Text>
          </View>
        }
      />

      <PlayerFormModal
        visible={modalVisible}
        editingPlayer={editingPlayer}
        existingPlayers={players}
        slotContext={editingStatusInfo?.status ?? null}
        slotLabel={editingStatusInfo?.slotLabel ?? null}
        addMode="roster"
        onClose={closeModal}
        onSave={handleSave}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.pitchDark,
    paddingTop: TOP_INSET + spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomLeftRadius: radii.lg,
    borderBottomRightRadius: radii.lg,
    overflow: 'hidden',
    position: 'relative',
    gap: spacing.sm,
  },
  pitchLineVertical: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: '20%',
    width: 1.5,
    backgroundColor: colors.pitchLine,
  },
  pitchCircle: {
    position: 'absolute',
    right: -46,
    top: '20%',
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 1.5,
    borderColor: colors.pitchLine,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  backButton: {
    backgroundColor: colors.pitchMid,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.16)',
  },
  backButtonText: {
    color: colors.textOnDark,
    fontSize: 13,
    fontWeight: '700',
  },
  countPill: {
    backgroundColor: 'rgba(34, 197, 94, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.45)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radii.pill,
  },
  countPillText: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '700',
  },
  headerBody: {
    gap: 4,
  },
  title: {
    color: colors.textOnDark,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  subtitle: {
    color: colors.textOnDarkMuted,
    fontSize: 14,
    lineHeight: 20,
    maxWidth: 340,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: 2,
  },
  statChip: {
    flex: 1,
    minWidth: 62,
    backgroundColor: colors.pitchMid,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.pitchLine,
    paddingVertical: 7,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  statValue: {
    color: colors.accent,
    fontSize: 16,
    fontWeight: '800',
  },
  statLabel: {
    color: colors.textOnDarkMuted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  toolbar: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xs,
    gap: spacing.sm,
  },
  addButton: {
    backgroundColor: colors.pitchDark,
    borderRadius: radii.sm,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.pitchMid,
  },
  addButtonText: {
    color: colors.accent,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  filterRow: {
    gap: spacing.xs,
    paddingRight: spacing.sm,
  },
  filterChip: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.pill,
    paddingHorizontal: 13,
    paddingVertical: 7,
  },
  filterChipActive: {
    backgroundColor: colors.pitchDark,
    borderColor: colors.accent,
  },
  filterChipText: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  filterChipTextActive: {
    color: colors.textOnDark,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xl,
    gap: spacing.sm,
  },
  emptyState: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    alignItems: 'center',
    gap: 6,
    marginTop: spacing.xs,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  footerNotice: {
    marginTop: spacing.xs,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  footerNoticeText: {
    fontSize: 12,
    lineHeight: 18,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  buttonPressed: {
    opacity: 0.85,
  },
});
