import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  formatPlayerCount,
  getPositionOption,
} from '../features/players/constants';
import { Player } from '../types/player';
import { colors, radii, spacing } from '../utils/theme';

interface BenchSectionProps {
  players: Player[];
  selectedPlayerId: number | null;
  hasEmptyPitchSlot: boolean;
  onPressPlayer: (player: Player) => void;
  onPressSwap: (player: Player) => void;
  onPressAddBenchPlayer: () => void;
}

export function BenchSection({
  players,
  selectedPlayerId,
  hasEmptyPitchSlot,
  onPressPlayer,
  onPressSwap,
  onPressAddBenchPlayer,
}: BenchSectionProps) {
  const isSwapActive = selectedPlayerId !== null;
  const isPitchPlayerSelected =
    selectedPlayerId !== null &&
    !players.some((player) => player.id === selectedPlayerId);

  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <View style={styles.titleGroup}>
          <Text style={styles.title}>KLUPA</Text>
          <View style={styles.countPill}>
            <Text style={styles.countText}>
              {formatPlayerCount(players.length)}
            </Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Dodaj novega igralca na klop"
          onPress={onPressAddBenchPlayer}
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.addButtonText}>+ Dodaj</Text>
        </Pressable>
      </View>

      {isPitchPlayerSelected ? (
        <View style={styles.swapHint}>
          <Text style={styles.swapHintText}>
            Izberi igralca s klopi za zamenjavo z izbranim igralcem na igrišču.
          </Text>
        </View>
      ) : hasEmptyPitchSlot && players.length > 0 ? (
        <View style={styles.swapHint}>
          <Text style={styles.swapHintText}>
            Na igrišču je prosto mesto – klikni igralca ali gumb »⇄« za premik
            v začetno enajsterico.
          </Text>
        </View>
      ) : null}

      {players.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>Klop je trenutno prazna</Text>
          <Text style={styles.emptySubtitle}>
            Dodaj rezervnega igralca ali premakni igralca z igrišča na klop.
          </Text>
        </View>
      ) : (
        <View style={styles.list}>
          {players.map((player) => {
            const position = getPositionOption(player.position);
            const isSelected = selectedPlayerId === player.id;
            const isGoalkeeper = player.position === 'GOALKEEPER';
            const fullName = `${player.firstName} ${player.lastName}`;

            return (
              <Pressable
                key={player.id}
                accessibilityRole="button"
                accessibilityLabel={`Rezervni igralec ${fullName}, številka ${player.shirtNumber}`}
                accessibilityState={{ selected: isSelected }}
                onPress={() => onPressPlayer(player)}
                style={({ pressed }) => [
                  styles.card,
                  isPitchPlayerSelected && styles.cardCandidate,
                  isSelected && styles.cardSelected,
                  pressed && styles.cardPressed,
                ]}
              >
                <View
                  style={[
                    styles.jerseyBadge,
                    isGoalkeeper && styles.gkJerseyBadge,
                    isSelected && styles.selectedJerseyBadge,
                  ]}
                >
                  <Text
                    style={[
                      styles.jerseyNumber,
                      isGoalkeeper && styles.gkJerseyNumber,
                    ]}
                  >
                    {player.shirtNumber}
                  </Text>
                </View>

                <View style={styles.info}>
                  <Text style={styles.name} numberOfLines={1}>
                    {fullName}
                  </Text>
                  <View style={styles.metaRow}>
                    <View
                      style={[
                        styles.positionBadge,
                        { backgroundColor: position.badgeBackground },
                      ]}
                    >
                      <Text
                        style={[
                          styles.positionText,
                          { color: position.badgeText },
                        ]}
                      >
                        {position.shortLabel} · {position.label}
                      </Text>
                    </View>
                  </View>
                  {player.notes ? (
                    <Text style={styles.notes} numberOfLines={1}>
                      {player.notes}
                    </Text>
                  ) : null}
                </View>

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Menjava za ${fullName}`}
                  onPress={() => onPressSwap(player)}
                  style={({ pressed }) => [
                    styles.swapButton,
                    isPitchPlayerSelected && styles.swapButtonHighlight,
                    isSelected && styles.swapButtonSelected,
                    pressed && styles.buttonPressed,
                  ]}
                >
                  <Text
                    style={[
                      styles.swapButtonText,
                      isPitchPlayerSelected && styles.swapButtonTextHighlight,
                      isSelected && styles.swapButtonTextSelected,
                    ]}
                  >
                    {isSelected
                      ? 'Izbran'
                      : isPitchPlayerSelected
                        ? 'Zamenjaj'
                        : isSwapActive
                          ? '⇄'
                          : '⇄ Menjaj'}
                  </Text>
                </Pressable>
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flexShrink: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.8,
    color: colors.pitchDark,
  },
  countPill: {
    backgroundColor: colors.pitchDark,
    borderRadius: radii.pill,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  countText: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: '700',
  },
  addButton: {
    backgroundColor: colors.pitchDark,
    borderRadius: radii.pill,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  addButtonText: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '800',
  },
  swapHint: {
    backgroundColor: colors.accentSoft,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: 'rgba(22, 101, 52, 0.2)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 8,
  },
  swapHintText: {
    color: colors.accentDark,
    fontSize: 12.5,
    fontWeight: '600',
    lineHeight: 17,
  },
  list: {
    gap: spacing.xs + 2,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 10,
    paddingHorizontal: spacing.sm,
    gap: spacing.sm,
  },
  cardCandidate: {
    borderColor: colors.accent,
    borderWidth: 1.5,
    backgroundColor: '#F0FDF4',
  },
  cardSelected: {
    borderColor: colors.gold,
    borderWidth: 2,
    backgroundColor: '#FFFBEB',
  },
  cardPressed: {
    opacity: 0.88,
  },
  jerseyBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.pitchDark,
    borderWidth: 1.5,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gkJerseyBadge: {
    backgroundColor: '#78350F',
    borderColor: colors.gold,
  },
  selectedJerseyBadge: {
    borderColor: '#FACC15',
    borderWidth: 2.5,
  },
  jerseyNumber: {
    color: colors.textOnDark,
    fontSize: 15,
    fontWeight: '800',
  },
  gkJerseyNumber: {
    color: colors.goldSoft,
  },
  info: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.xs,
  },
  positionBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radii.pill,
  },
  positionText: {
    fontSize: 11,
    fontWeight: '700',
  },
  notes: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  swapButton: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 10,
    paddingVertical: 8,
    minHeight: 34,
    justifyContent: 'center',
    alignItems: 'center',
  },
  swapButtonHighlight: {
    backgroundColor: colors.pitchDark,
    borderColor: colors.accent,
  },
  swapButtonSelected: {
    backgroundColor: '#FACC15',
    borderColor: colors.pitchDark,
  },
  swapButtonText: {
    color: colors.pitchDark,
    fontSize: 12,
    fontWeight: '700',
  },
  swapButtonTextHighlight: {
    color: colors.accent,
  },
  swapButtonTextSelected: {
    color: colors.pitchDark,
    fontWeight: '800',
  },
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    alignItems: 'center',
    gap: 4,
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  emptySubtitle: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  buttonPressed: {
    opacity: 0.82,
  },
});
