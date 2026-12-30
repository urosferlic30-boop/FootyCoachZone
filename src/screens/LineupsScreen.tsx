import { useMemo, useState } from 'react';
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StatusBar as NativeStatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { BenchSection } from '../components/BenchSection';
import { LineupPlayerPickerModal } from '../components/LineupPlayerPickerModal';
import { PlayerFormModal } from '../components/PlayerFormModal';
import { TacticalPitch } from '../components/TacticalPitch';
import {
  findSlotIdByPlayerId,
  FORMATIONS,
  getFormation,
} from '../features/lineups/formations';
import { getPositionOption } from '../features/players/constants';
import {
  FormationId,
  FormationSlot,
  LineupAssignments,
  Player,
} from '../types/player';
import { colors, radii, spacing } from '../utils/theme';

interface LineupsScreenProps {
  players: Player[];
  formationId: FormationId;
  lineup: LineupAssignments;
  benchIds: number[];
  onBack: () => void;
  onChangeFormation: (formationId: FormationId) => void;
  onAddPlayer: (
    data: Omit<Player, 'id'>,
    destination?: { type: 'pitch'; slotId: string } | { type: 'bench' }
  ) => void;
  onUpdatePlayer: (id: number, data: Omit<Player, 'id'>) => void;
  onDeletePlayer: (id: number) => void;
  onMoveToBench: (playerId: number) => void;
  onPlaceInSlot: (playerId: number, slotId: string) => void;
  onSwapPlayers: (firstPlayerId: number, secondPlayerId: number) => void;
  onPlaceOnEmptySlot: (playerId: number) => void;
  onRemoveFromLineup: (playerId: number) => void;
}

const TOP_INSET =
  Platform.OS === 'android' ? (NativeStatusBar.currentHeight ?? 24) : 48;

export function LineupsScreen({
  players,
  formationId,
  lineup,
  benchIds,
  onBack,
  onChangeFormation,
  onAddPlayer,
  onUpdatePlayer,
  onDeletePlayer,
  onMoveToBench,
  onPlaceInSlot,
  onSwapPlayers,
  onPlaceOnEmptySlot,
  onRemoveFromLineup,
}: LineupsScreenProps) {
  const [selectedPlayerId, setSelectedPlayerId] = useState<number | null>(null);
  const [swapMode, setSwapMode] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);
  const [addDestination, setAddDestination] = useState<
    | { type: 'pitch'; slot: FormationSlot }
    | { type: 'bench' }
    | null
  >(null);

  const [pickerVisible, setPickerVisible] = useState(false);
  const [pickerTarget, setPickerTarget] = useState<'pitch' | 'bench'>('bench');
  const [pickerTargetSlot, setPickerTargetSlot] =
    useState<FormationSlot | null>(null);

  const activeFormation = useMemo(
    () => getFormation(formationId),
    [formationId]
  );

  const playerMap = useMemo(
    () => new Map(players.map((player) => [player.id, player])),
    [players]
  );

  const starterIdSet = useMemo(() => {
    const ids = new Set<number>();
    for (const slot of activeFormation.slots) {
      const assignedId = lineup[slot.id] ?? null;
      if (assignedId !== null && playerMap.has(assignedId)) {
        ids.add(assignedId);
      }
    }
    return ids;
  }, [activeFormation, lineup, playerMap]);

  const benchIdSet = useMemo(() => {
    const ids = new Set<number>();
    for (const id of benchIds) {
      if (!starterIdSet.has(id) && playerMap.has(id)) {
        ids.add(id);
      }
    }
    return ids;
  }, [benchIds, starterIdSet, playerMap]);

  const benchPlayers = useMemo(() => {
    const result: Player[] = [];
    const seen = new Set<number>();
    for (const id of benchIds) {
      if (!seen.has(id) && benchIdSet.has(id)) {
        const player = playerMap.get(id);
        if (player) {
          seen.add(id);
          result.push(player);
        }
      }
    }
    return result.sort((a, b) => a.shirtNumber - b.shirtNumber);
  }, [benchIds, benchIdSet, playerMap]);

  const unassignedPlayers = useMemo(
    () =>
      players
        .filter(
          (player) =>
            !starterIdSet.has(player.id) && !benchIdSet.has(player.id)
        )
        .sort((a, b) => a.shirtNumber - b.shirtNumber),
    [players, starterIdSet, benchIdSet]
  );

  const selectedPlayer = useMemo(
    () =>
      selectedPlayerId !== null
        ? (playerMap.get(selectedPlayerId) ?? null)
        : null,
    [playerMap, selectedPlayerId]
  );

  const hasEmptyPitchSlot = starterIdSet.size < activeFormation.slots.length;

  const editingSlotId =
    editingPlayer !== null
      ? findSlotIdByPlayerId(lineup, editingPlayer.id)
      : null;
  const editingSlot =
    editingSlotId !== null
      ? (activeFormation.slots.find((slot) => slot.id === editingSlotId) ??
        null)
      : null;

  function clearSelection() {
    setSelectedPlayerId(null);
    setSwapMode(false);
  }

  function handleFormationPress(nextFormationId: FormationId) {
    if (nextFormationId === formationId) {
      return;
    }
    clearSelection();
    onChangeFormation(nextFormationId);
  }

  function handleToggleSwapMode() {
    if (swapMode || selectedPlayerId !== null) {
      clearSelection();
    } else {
      setSwapMode(true);
    }
  }

  function openEditModal(player: Player) {
    setAddDestination(null);
    setEditingPlayer(player);
    setModalVisible(true);
  }

  function openAddModal(
    destination: { type: 'pitch'; slot: FormationSlot } | { type: 'bench' }
  ) {
    clearSelection();
    setEditingPlayer(null);
    setAddDestination(destination);
    setModalVisible(true);
  }

  function closeModal() {
    setModalVisible(false);
    setEditingPlayer(null);
    setAddDestination(null);
  }

  function openPitchPicker(slot: FormationSlot) {
    clearSelection();
    setPickerTarget('pitch');
    setPickerTargetSlot(slot);
    setPickerVisible(true);
  }

  function openBenchPicker() {
    clearSelection();
    setPickerTarget('bench');
    setPickerTargetSlot(null);
    setPickerVisible(true);
  }

  function closePicker() {
    setPickerVisible(false);
    setPickerTargetSlot(null);
  }

  function handlePickerSelectPlayer(player: Player) {
    if (pickerTarget === 'pitch' && pickerTargetSlot) {
      onPlaceInSlot(player.id, pickerTargetSlot.id);
    } else {
      onMoveToBench(player.id);
    }
    closePicker();
  }

  function handlePickerCreateNew() {
    const destination:
      | { type: 'pitch'; slot: FormationSlot }
      | { type: 'bench' } =
      pickerTarget === 'pitch' && pickerTargetSlot
        ? { type: 'pitch', slot: pickerTargetSlot }
        : { type: 'bench' };
    closePicker();
    openAddModal(destination);
  }

  function handlePitchPlayerPress(player: Player) {
    if (selectedPlayerId !== null) {
      if (selectedPlayerId === player.id) {
        clearSelection();
      } else {
        onSwapPlayers(selectedPlayerId, player.id);
        clearSelection();
      }
      return;
    }

    if (swapMode) {
      setSelectedPlayerId(player.id);
      return;
    }

    openEditModal(player);
  }

  function handleEmptySlotPress(slot: FormationSlot) {
    if (selectedPlayerId !== null) {
      onPlaceInSlot(selectedPlayerId, slot.id);
      clearSelection();
      return;
    }

    openPitchPicker(slot);
  }

  function handleBenchPlayerPress(player: Player) {
    if (selectedPlayerId !== null) {
      if (selectedPlayerId === player.id) {
        clearSelection();
      } else {
        onSwapPlayers(selectedPlayerId, player.id);
        clearSelection();
      }
      return;
    }

    if (swapMode) {
      setSelectedPlayerId(player.id);
      return;
    }

    openEditModal(player);
  }

  function handleBenchQuickSwap(player: Player) {
    if (selectedPlayerId !== null) {
      if (selectedPlayerId === player.id) {
        clearSelection();
      } else {
        onSwapPlayers(selectedPlayerId, player.id);
        clearSelection();
      }
      return;
    }

    if (hasEmptyPitchSlot) {
      onPlaceOnEmptySlot(player.id);
      return;
    }

    setSwapMode(true);
    setSelectedPlayerId(player.id);
  }

  function handleSaveModal(data: Omit<Player, 'id'>) {
    if (editingPlayer) {
      onUpdatePlayer(editingPlayer.id, data);
    } else if (addDestination?.type === 'pitch') {
      onAddPlayer(data, { type: 'pitch', slotId: addDestination.slot.id });
    } else {
      onAddPlayer(data, { type: 'bench' });
    }
    closeModal();
  }

  function handleStartSwapFromModal() {
    if (!editingPlayer) {
      return;
    }
    const targetId = editingPlayer.id;
    closeModal();
    setSwapMode(true);
    setSelectedPlayerId(targetId);
  }

  function handleMoveToBenchFromModal() {
    if (!editingPlayer) {
      return;
    }
    onMoveToBench(editingPlayer.id);
    closeModal();
    clearSelection();
  }

  function handlePlaceOnEmptySlotFromModal() {
    if (!editingPlayer) {
      return;
    }
    onPlaceOnEmptySlot(editingPlayer.id);
    closeModal();
    clearSelection();
  }

  function handleRemoveFromLineupModal() {
    if (!editingPlayer) {
      return;
    }
    onRemoveFromLineup(editingPlayer.id);
    closeModal();
    clearSelection();
  }

  function handleDeleteFromModal() {
    if (!editingPlayer) {
      return;
    }
    const target = editingPlayer;
    Alert.alert(
      'Brisanje igralca',
      `Ali res želiš odstraniti igralca ${target.firstName} ${target.lastName} (#${target.shirtNumber}) iz ekipe?`,
      [
        { text: 'Prekliči', style: 'cancel' },
        {
          text: 'Izbriši',
          style: 'destructive',
          onPress: () => {
            onDeletePlayer(target.id);
            closeModal();
            clearSelection();
          },
        },
      ]
    );
  }

  const isSwapActive = swapMode || selectedPlayerId !== null;
  const selectedIsStarter =
    selectedPlayer !== null && starterIdSet.has(selectedPlayer.id);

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

          <View style={styles.summaryPills}>
            <View style={styles.summaryPillPitch}>
              <Text style={styles.summaryPillPitchText}>
                {starterIdSet.size}/{activeFormation.slots.length}
              </Text>
            </View>
            <View style={styles.summaryPillBench}>
              <Text style={styles.summaryPillBenchText}>
                Klop: {benchPlayers.length}
              </Text>
            </View>
            {unassignedPlayers.length > 0 ? (
              <View style={styles.summaryPillUnassigned}>
                <Text style={styles.summaryPillUnassignedText}>
                  Izven: {unassignedPlayers.length}
                </Text>
              </View>
            ) : null}
          </View>
        </View>

        <View style={styles.headerBody}>
          <Text style={styles.title}>Postave</Text>
          <Text style={styles.subtitle}>
            Taktična tabla · formacija {activeFormation.label}
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Formation selector and swap toggle */}
        <View style={styles.controlsBlock}>
          <View style={styles.controlsTopRow}>
            <Text style={styles.controlsLabel}>Formacija</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: isSwapActive }}
              onPress={handleToggleSwapMode}
              style={({ pressed }) => [
                styles.swapModeToggle,
                isSwapActive && styles.swapModeToggleActive,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text
                style={[
                  styles.swapModeToggleText,
                  isSwapActive && styles.swapModeToggleTextActive,
                ]}
              >
                {isSwapActive ? '✕ Končaj menjavo' : '⇄ Menjaj mesta'}
              </Text>
            </Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.formationRow}
          >
            {FORMATIONS.map((formation) => {
              const active = formation.id === formationId;
              return (
                <Pressable
                  key={formation.id}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => handleFormationPress(formation.id)}
                  style={[
                    styles.formationChip,
                    active && styles.formationChipActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.formationChipText,
                      active && styles.formationChipTextActive,
                    ]}
                  >
                    {formation.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* Selection / quick instruction banner */}
        {selectedPlayer ? (
          <View style={styles.selectionBanner}>
            <View style={styles.selectionTextWrap}>
              <Text style={styles.selectionTitle}>
                Izbran: #{selectedPlayer.shirtNumber} {selectedPlayer.lastName}
              </Text>
              <Text style={styles.selectionSubtitle}>
                {selectedIsStarter
                  ? 'Pritisni drugo mesto na igrišču ali igralca na klopi za menjavo.'
                  : 'Pritisni igralca ali prazno mesto na igrišču za vstop v postavo.'}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={clearSelection}
              style={({ pressed }) => [
                styles.cancelSelectionButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.cancelSelectionText}>Prekliči</Text>
            </Pressable>
          </View>
        ) : swapMode ? (
          <View style={styles.selectionBanner}>
            <View style={styles.selectionTextWrap}>
              <Text style={styles.selectionTitle}>Način menjave mest</Text>
              <Text style={styles.selectionSubtitle}>
                Pritisni prvega igralca na igrišču ali na klopi, nato ciljno
                mesto.
              </Text>
            </View>
          </View>
        ) : (
          <View style={styles.tipBanner}>
            <Text style={styles.tipText}>
              Pritisni igralca za urejanje, prazno mesto za izbor ali »⇄ Menjaj
              mesta« za premik.
            </Text>
          </View>
        )}

        {/* Portrait tactical football pitch */}
        <TacticalPitch
          formation={activeFormation}
          lineup={lineup}
          players={players}
          selectedPlayerId={selectedPlayerId}
          swapMode={swapMode}
          onPressPlayer={handlePitchPlayerPress}
          onPressEmptySlot={handleEmptySlotPress}
        />

        {/* Bench section */}
        <BenchSection
          players={benchPlayers}
          selectedPlayerId={selectedPlayerId}
          hasEmptyPitchSlot={hasEmptyPitchSlot}
          onPressPlayer={handleBenchPlayerPress}
          onPressSwap={handleBenchQuickSwap}
          onPressAddBenchPlayer={openBenchPicker}
        />

        {/* Unassigned players from the shared Igralci roster */}
        {unassignedPlayers.length > 0 ? (
          <View style={styles.unassignedSection}>
            <View style={styles.unassignedHeader}>
              <Text style={styles.unassignedTitle}>IZVEN POSTAVE</Text>
              <View style={styles.unassignedCountPill}>
                <Text style={styles.unassignedCountText}>
                  {unassignedPlayers.length}
                </Text>
              </View>
            </View>
            <Text style={styles.unassignedSubtitle}>
              Igralci iz modula Igralci, ki še niso v začetni enajsterici ali na
              klopi.
            </Text>

            <View style={styles.unassignedList}>
              {unassignedPlayers.map((player) => {
                const position = getPositionOption(player.position);
                const fullName = `${player.firstName} ${player.lastName}`;
                const isGoalkeeper = player.position === 'GOALKEEPER';

                return (
                  <View key={player.id} style={styles.unassignedCard}>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Uredi igralca ${fullName}`}
                      onPress={() => openEditModal(player)}
                      style={styles.unassignedMain}
                    >
                      <View
                        style={[
                          styles.unassignedJersey,
                          isGoalkeeper && styles.unassignedGkJersey,
                        ]}
                      >
                        <Text
                          style={[
                            styles.unassignedJerseyText,
                            isGoalkeeper && styles.unassignedGkJerseyText,
                          ]}
                        >
                          {player.shirtNumber}
                        </Text>
                      </View>
                      <View style={styles.unassignedInfo}>
                        <Text style={styles.unassignedName} numberOfLines={1}>
                          {fullName}
                        </Text>
                        <View
                          style={[
                            styles.unassignedPosBadge,
                            { backgroundColor: position.badgeBackground },
                          ]}
                        >
                          <Text
                            style={[
                              styles.unassignedPosText,
                              { color: position.badgeText },
                            ]}
                          >
                            {position.shortLabel} · {position.label}
                          </Text>
                        </View>
                      </View>
                    </Pressable>

                    <View style={styles.unassignedActions}>
                      {hasEmptyPitchSlot ? (
                        <Pressable
                          accessibilityRole="button"
                          accessibilityLabel={`Dodaj ${fullName} na igrišče`}
                          onPress={() => onPlaceOnEmptySlot(player.id)}
                          style={({ pressed }) => [
                            styles.unassignedActionPitch,
                            pressed && styles.buttonPressed,
                          ]}
                        >
                          <Text style={styles.unassignedActionPitchText}>
                            + Igrišče
                          </Text>
                        </Pressable>
                      ) : null}
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Dodaj ${fullName} na klop`}
                        onPress={() => onMoveToBench(player.id)}
                        style={({ pressed }) => [
                          styles.unassignedActionBench,
                          pressed && styles.buttonPressed,
                        ]}
                      >
                        <Text style={styles.unassignedActionBenchText}>
                          + Klop
                        </Text>
                      </Pressable>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        ) : null}

        <View style={styles.footerNotice}>
          <Text style={styles.footerNoticeText}>
            Postava in podatki igralcev so skupni za modula Igralci in Postave
            ter začasno shranjeni v pomnilniku (React useState).
          </Text>
        </View>
      </ScrollView>

      <LineupPlayerPickerModal
        visible={pickerVisible}
        target={pickerTarget}
        targetSlot={pickerTargetSlot}
        unassignedPlayers={unassignedPlayers}
        benchPlayers={benchPlayers}
        onClose={closePicker}
        onSelectPlayer={handlePickerSelectPlayer}
        onCreateNewPlayer={handlePickerCreateNew}
      />

      <PlayerFormModal
        visible={modalVisible}
        editingPlayer={editingPlayer}
        existingPlayers={players}
        slotContext={
          editingPlayer
            ? editingSlot
              ? 'pitch'
              : benchIdSet.has(editingPlayer.id)
                ? 'bench'
                : 'unassigned'
            : null
        }
        slotLabel={editingSlot?.label ?? null}
        addMode={
          addDestination?.type === 'pitch'
            ? 'pitch'
            : addDestination?.type === 'bench'
              ? 'bench'
              : 'roster'
        }
        addTargetLabel={
          addDestination?.type === 'pitch' ? addDestination.slot.label : null
        }
        hasEmptyPitchSlot={hasEmptyPitchSlot}
        onClose={closeModal}
        onSave={handleSaveModal}
        onStartSwap={
          editingPlayer &&
          (editingSlot || benchIdSet.has(editingPlayer.id))
            ? handleStartSwapFromModal
            : undefined
        }
        onMoveToBench={
          editingPlayer && !benchIdSet.has(editingPlayer.id)
            ? handleMoveToBenchFromModal
            : undefined
        }
        onPlaceOnEmptySlot={
          editingPlayer && !editingSlot && hasEmptyPitchSlot
            ? handlePlaceOnEmptySlotFromModal
            : undefined
        }
        onRemoveFromLineup={
          editingPlayer &&
          (editingSlot || benchIdSet.has(editingPlayer.id))
            ? handleRemoveFromLineupModal
            : undefined
        }
        onDelete={editingPlayer ? handleDeleteFromModal : undefined}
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
    paddingTop: TOP_INSET + spacing.xs + 2,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm + 2,
    borderBottomLeftRadius: radii.lg,
    borderBottomRightRadius: radii.lg,
    overflow: 'hidden',
    position: 'relative',
    gap: 6,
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
    right: -48,
    top: '12%',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1.5,
    borderColor: colors.pitchLine,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.xs,
  },
  backButton: {
    backgroundColor: colors.pitchMid,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.16)',
  },
  backButtonText: {
    color: colors.textOnDark,
    fontSize: 13,
    fontWeight: '700',
  },
  summaryPills: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
  },
  summaryPillPitch: {
    backgroundColor: 'rgba(34, 197, 94, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.45)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.pill,
  },
  summaryPillPitchText: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '800',
  },
  summaryPillBench: {
    backgroundColor: 'rgba(245, 158, 11, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.45)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.pill,
  },
  summaryPillBenchText: {
    color: colors.goldSoft,
    fontSize: 12,
    fontWeight: '700',
  },
  summaryPillUnassigned: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.pill,
  },
  summaryPillUnassignedText: {
    color: colors.textOnDark,
    fontSize: 12,
    fontWeight: '700',
  },
  headerBody: {
    gap: 1,
  },
  title: {
    color: colors.textOnDark,
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  subtitle: {
    color: colors.textOnDarkMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  scrollContent: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm + 2,
    paddingBottom: spacing.xl,
    gap: spacing.sm + 2,
  },
  controlsBlock: {
    gap: spacing.xs + 2,
  },
  controlsTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  controlsLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.pitchDark,
    letterSpacing: 0.3,
  },
  swapModeToggle: {
    backgroundColor: colors.surface,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  swapModeToggleActive: {
    backgroundColor: colors.pitchDark,
    borderColor: '#FACC15',
  },
  swapModeToggleText: {
    color: colors.pitchDark,
    fontSize: 12,
    fontWeight: '700',
  },
  swapModeToggleTextActive: {
    color: '#FACC15',
  },
  formationRow: {
    gap: spacing.xs,
    paddingRight: spacing.xs,
  },
  formationChip: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.pill,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  formationChipActive: {
    backgroundColor: colors.pitchDark,
    borderColor: colors.accent,
  },
  formationChipText: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '700',
  },
  formationChipTextActive: {
    color: colors.accent,
  },
  selectionBanner: {
    backgroundColor: colors.pitchDark,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: '#FACC15',
    paddingVertical: 10,
    paddingHorizontal: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  selectionTextWrap: {
    flex: 1,
    gap: 2,
  },
  selectionTitle: {
    color: '#FACC15',
    fontSize: 13.5,
    fontWeight: '800',
  },
  selectionSubtitle: {
    color: colors.textOnDarkMuted,
    fontSize: 12,
    lineHeight: 16,
  },
  cancelSelectionButton: {
    backgroundColor: colors.pitchMid,
    borderRadius: radii.sm,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  cancelSelectionText: {
    color: colors.textOnDark,
    fontSize: 12,
    fontWeight: '700',
  },
  tipBanner: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.sm,
    paddingVertical: 7,
  },
  tipText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  unassignedSection: {
    gap: spacing.xs + 2,
    marginTop: spacing.xs,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
  },
  unassignedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  unassignedTitle: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.6,
    color: colors.pitchDark,
  },
  unassignedCountPill: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.pill,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  unassignedCountText: {
    color: colors.textPrimary,
    fontSize: 11,
    fontWeight: '800',
  },
  unassignedSubtitle: {
    color: colors.textSecondary,
    fontSize: 12.5,
    lineHeight: 17,
  },
  unassignedList: {
    gap: spacing.xs,
  },
  unassignedCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    gap: spacing.xs + 2,
  },
  unassignedMain: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  unassignedJersey: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unassignedGkJersey: {
    backgroundColor: colors.goldSoft,
    borderColor: colors.gold,
  },
  unassignedJerseyText: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '800',
  },
  unassignedGkJerseyText: {
    color: '#92400E',
  },
  unassignedInfo: {
    flex: 1,
    gap: 3,
  },
  unassignedName: {
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  unassignedPosBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radii.pill,
  },
  unassignedPosText: {
    fontSize: 11,
    fontWeight: '700',
  },
  unassignedActions: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  unassignedActionPitch: {
    flex: 1,
    backgroundColor: colors.pitchDark,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.accent,
    paddingVertical: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unassignedActionPitchText: {
    color: colors.accent,
    fontSize: 12.5,
    fontWeight: '800',
  },
  unassignedActionBench: {
    flex: 1,
    backgroundColor: colors.goldSoft,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.4)',
    paddingVertical: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unassignedActionBenchText: {
    color: '#92400E',
    fontSize: 12.5,
    fontWeight: '700',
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
    lineHeight: 17,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  buttonPressed: {
    opacity: 0.85,
  },
});
