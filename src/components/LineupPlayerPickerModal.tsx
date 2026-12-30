import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { getPositionOption } from '../features/players/constants';
import { FormationSlot, Player } from '../types/player';
import { colors, radii, spacing } from '../utils/theme';

interface LineupPlayerPickerModalProps {
  visible: boolean;
  target: 'pitch' | 'bench';
  targetSlot: FormationSlot | null;
  unassignedPlayers: Player[];
  benchPlayers: Player[];
  onClose: () => void;
  onSelectPlayer: (player: Player) => void;
  onCreateNewPlayer: () => void;
}

function PlayerPickerRow({
  player,
  sourceLabel,
  actionLabel,
  highlight,
  onPress,
}: {
  player: Player;
  sourceLabel: string;
  actionLabel: string;
  highlight?: boolean;
  onPress: () => void;
}) {
  const position = getPositionOption(player.position);
  const isGoalkeeper = player.position === 'GOALKEEPER';
  const fullName = `${player.firstName} ${player.lastName}`;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${actionLabel}: ${fullName}, številka ${player.shirtNumber}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.playerRow,
        highlight && styles.playerRowHighlight,
        pressed && styles.buttonPressed,
      ]}
    >
      <View
        style={[
          styles.jerseyBadge,
          isGoalkeeper && styles.gkJerseyBadge,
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

      <View style={styles.playerInfo}>
        <Text style={styles.playerName} numberOfLines={1}>
          {fullName}
        </Text>
        <View style={styles.metaRow}>
          <View
            style={[
              styles.positionBadge,
              { backgroundColor: position.badgeBackground },
            ]}
          >
            <Text style={[styles.positionText, { color: position.badgeText }]}>
              {position.shortLabel} · {position.label}
            </Text>
          </View>
          <Text style={styles.sourceText}>{sourceLabel}</Text>
        </View>
      </View>

      <View style={styles.actionPill}>
        <Text style={styles.actionPillText}>{actionLabel}</Text>
      </View>
    </Pressable>
  );
}

export function LineupPlayerPickerModal({
  visible,
  target,
  targetSlot,
  unassignedPlayers,
  benchPlayers,
  onClose,
  onSelectPlayer,
  onCreateNewPlayer,
}: LineupPlayerPickerModalProps) {
  const isPitchTarget = target === 'pitch' && targetSlot !== null;
  const availableBenchPlayers = isPitchTarget ? benchPlayers : [];
  const hasAnyOption =
    unassignedPlayers.length > 0 || availableBenchPlayers.length > 0;

  // Sort candidates so exact position matches for a pitch slot appear first
  const sortedUnassigned = [...unassignedPlayers].sort((a, b) => {
    if (isPitchTarget && targetSlot) {
      const aMatches = a.position === targetSlot.role ? 0 : 1;
      const bMatches = b.position === targetSlot.role ? 0 : 1;
      if (aMatches !== bMatches) {
        return aMatches - bMatches;
      }
    }
    return a.shirtNumber - b.shirtNumber;
  });

  const sortedBench = [...availableBenchPlayers].sort((a, b) => {
    if (isPitchTarget && targetSlot) {
      const aMatches = a.position === targetSlot.role ? 0 : 1;
      const bMatches = b.position === targetSlot.role ? 0 : 1;
      if (aMatches !== bMatches) {
        return aMatches - bMatches;
      }
    }
    return a.shirtNumber - b.shirtNumber;
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable style={styles.backdropTouch} onPress={onClose} />

        <View style={styles.sheet}>
          <View style={styles.header}>
            <View style={styles.headerTextWrap}>
              <Text style={styles.headerTitle}>
                {isPitchTarget
                  ? `Dodaj na mesto ${targetSlot.label}`
                  : 'Dodaj igralca na klop'}
              </Text>
              <Text style={styles.headerSubtitle}>
                {isPitchTarget
                  ? 'Izberi obstoječega igralca iz ekipe ali ustvari novega. Igralec ne bo podvojen.'
                  : 'Izberi igralca iz modula Igralci, ki še ni vključen v postavo.'}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Zapri izbor igralca"
              onPress={onClose}
              style={({ pressed }) => [
                styles.closeButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            {sortedUnassigned.length > 0 ? (
              <View style={styles.group}>
                <Text style={styles.groupTitle}>
                  Ni v postavi ({sortedUnassigned.length})
                </Text>
                {sortedUnassigned.map((player) => (
                  <PlayerPickerRow
                    key={player.id}
                    player={player}
                    sourceLabel={
                      isPitchTarget && targetSlot && player.position === targetSlot.role
                        ? 'Ustreza položaju'
                        : 'Iz Igralcev'
                    }
                    actionLabel={isPitchTarget ? '+ Postavi' : '+ Klop'}
                    highlight={Boolean(
                      isPitchTarget &&
                        targetSlot &&
                        player.position === targetSlot.role
                    )}
                    onPress={() => onSelectPlayer(player)}
                  />
                ))}
              </View>
            ) : null}

            {sortedBench.length > 0 ? (
              <View style={styles.group}>
                <Text style={styles.groupTitle}>
                  Na klopi ({sortedBench.length})
                </Text>
                {sortedBench.map((player) => (
                  <PlayerPickerRow
                    key={player.id}
                    player={player}
                    sourceLabel={
                      targetSlot && player.position === targetSlot.role
                        ? 'Klop · ustreza'
                        : 'S klopi'
                    }
                    actionLabel="↑ Na igrišče"
                    highlight={Boolean(
                      targetSlot && player.position === targetSlot.role
                    )}
                    onPress={() => onSelectPlayer(player)}
                  />
                ))}
              </View>
            ) : null}

            {!hasAnyOption ? (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyTitle}>
                  Vsi igralci so že vključeni v postavo
                </Text>
                <Text style={styles.emptySubtitle}>
                  {isPitchTarget
                    ? 'Na klopi in izven postave trenutno ni prostih igralcev. Lahko pa ustvariš novega igralca.'
                    : 'Vsak igralec iz modula Igralci je že na igrišču ali na klopi. Lahko dodaš novega igralca.'}
                </Text>
              </View>
            ) : null}

            <Pressable
              accessibilityRole="button"
              onPress={onCreateNewPlayer}
              style={({ pressed }) => [
                styles.createButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.createButtonText}>
                + Ustvari novega igralca
              </Text>
            </Pressable>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(11, 29, 22, 0.58)',
    justifyContent: 'flex-end',
  },
  backdropTouch: {
    flex: 1,
  },
  sheet: {
    maxHeight: '85%',
    backgroundColor: colors.background,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    overflow: 'hidden',
  },
  header: {
    backgroundColor: colors.pitchDark,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  headerTextWrap: {
    flex: 1,
    gap: 2,
  },
  headerTitle: {
    color: colors.textOnDark,
    fontSize: 19,
    fontWeight: '800',
  },
  headerSubtitle: {
    color: colors.textOnDarkMuted,
    fontSize: 13,
    lineHeight: 18,
  },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: radii.pill,
    backgroundColor: colors.pitchMid,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    color: colors.textOnDark,
    fontSize: 15,
    fontWeight: '700',
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.xl + 10,
  },
  group: {
    gap: spacing.xs + 2,
  },
  groupTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.pitchDark,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  playerRow: {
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
  playerRowHighlight: {
    borderColor: colors.accent,
    backgroundColor: '#F0FDF4',
  },
  jerseyBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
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
  jerseyNumber: {
    color: colors.textOnDark,
    fontSize: 14,
    fontWeight: '800',
  },
  gkJerseyNumber: {
    color: colors.goldSoft,
  },
  playerInfo: {
    flex: 1,
    gap: 3,
  },
  playerName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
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
  sourceText: {
    fontSize: 11.5,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  actionPill: {
    backgroundColor: colors.pitchDark,
    borderRadius: radii.sm,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  actionPillText: {
    color: colors.accent,
    fontSize: 12,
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
    fontSize: 14.5,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  createButton: {
    backgroundColor: colors.pitchDark,
    borderRadius: radii.sm,
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.accent,
  },
  createButtonText: {
    color: colors.accent,
    fontSize: 14.5,
    fontWeight: '800',
  },
  buttonPressed: {
    opacity: 0.85,
  },
});
