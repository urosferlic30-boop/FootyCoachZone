import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getPositionOption } from '../features/players/constants';
import { Player, PlayerLineupStatus } from '../types/player';
import { colors, radii, spacing } from '../utils/theme';

interface PlayerCardProps {
  player: Player;
  lineupStatus?: PlayerLineupStatus;
  lineupSlotLabel?: string | null;
  onEdit: (player: Player) => void;
  onDelete: (player: Player) => void;
}

export function PlayerCard({
  player,
  lineupStatus,
  lineupSlotLabel,
  onEdit,
  onDelete,
}: PlayerCardProps) {
  const position = getPositionOption(player.position);
  const fullName = `${player.firstName} ${player.lastName}`;
  const statusMeta =
    lineupStatus === 'pitch'
      ? {
          label: lineupSlotLabel
            ? `V postavi · ${lineupSlotLabel}`
            : 'V postavi',
          style: styles.statusPitch,
          textStyle: styles.statusPitchText,
        }
      : lineupStatus === 'bench'
        ? {
            label: 'Na klopi',
            style: styles.statusBench,
            textStyle: styles.statusBenchText,
          }
        : lineupStatus === 'unassigned'
          ? {
              label: 'Ni v postavi',
              style: styles.statusUnassigned,
              textStyle: styles.statusUnassignedText,
            }
          : null;

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.jerseyBadge}>
          <Text style={styles.jerseyHash}>#</Text>
          <Text style={styles.jerseyNumber}>{player.shirtNumber}</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.name}>{fullName}</Text>
          <View style={styles.metaRow}>
            <View
              style={[
                styles.positionBadge,
                { backgroundColor: position.badgeBackground },
              ]}
            >
              <Text
                style={[styles.positionText, { color: position.badgeText }]}
              >
                {position.shortLabel} · {position.label}
              </Text>
            </View>
            {statusMeta ? (
              <View style={[styles.statusBadge, statusMeta.style]}>
                <Text style={[styles.statusBadgeText, statusMeta.textStyle]}>
                  {statusMeta.label}
                </Text>
              </View>
            ) : null}
          </View>
          {player.notes ? (
            <Text style={styles.notes} numberOfLines={2}>
              {player.notes}
            </Text>
          ) : null}
        </View>
      </View>

      <View style={styles.actionsRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Uredi igralca ${fullName}`}
          onPress={() => onEdit(player)}
          style={({ pressed }) => [
            styles.actionButton,
            styles.editButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.editButtonText}>Uredi</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Izbriši igralca ${fullName}`}
          onPress={() => onDelete(player)}
          style={({ pressed }) => [
            styles.actionButton,
            styles.deleteButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.deleteButtonText}>Izbriši</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  jerseyBadge: {
    minWidth: 54,
    height: 54,
    paddingHorizontal: 8,
    borderRadius: radii.sm,
    backgroundColor: colors.pitchDark,
    borderWidth: 1.5,
    borderColor: 'rgba(34, 197, 94, 0.45)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  jerseyHash: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
    marginRight: 1,
  },
  jerseyNumber: {
    color: colors.textOnDark,
    fontSize: 22,
    fontWeight: '800',
  },
  info: {
    flex: 1,
    gap: 5,
  },
  name: {
    fontSize: 17,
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
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.pill,
  },
  positionText: {
    fontSize: 12,
    fontWeight: '700',
  },
  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  statusBadgeText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  statusPitch: {
    backgroundColor: colors.accentSoft,
    borderColor: 'rgba(22, 101, 52, 0.22)',
  },
  statusPitchText: {
    color: colors.accentDark,
  },
  statusBench: {
    backgroundColor: colors.goldSoft,
    borderColor: 'rgba(245, 158, 11, 0.35)',
  },
  statusBenchText: {
    color: '#92400E',
  },
  statusUnassigned: {
    backgroundColor: colors.surfaceMuted,
    borderColor: colors.border,
  },
  statusUnassignedText: {
    color: colors.textSecondary,
  },
  notes: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
    marginTop: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingTop: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceMuted,
  },
  actionButton: {
    flex: 1,
    minHeight: 40,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  editButton: {
    backgroundColor: colors.accentSoft,
    borderColor: 'rgba(22, 101, 52, 0.18)',
  },
  deleteButton: {
    backgroundColor: colors.dangerSoft,
    borderColor: colors.dangerBorder,
  },
  buttonPressed: {
    opacity: 0.78,
  },
  editButtonText: {
    color: colors.accentDark,
    fontSize: 14,
    fontWeight: '700',
  },
  deleteButtonText: {
    color: colors.danger,
    fontSize: 14,
    fontWeight: '700',
  },
});
