import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing } from '../utils/theme';

interface InfoCardProps {
  code: string;
  title: string;
  description: string;
  status: string;
  onPress?: () => void;
  active?: boolean;
  actionLabel?: string;
}

export function InfoCard({
  code,
  title,
  description,
  status,
  onPress,
  active = false,
  actionLabel,
}: InfoCardProps) {
  const cardContent = (
    <>
      <View style={[styles.badge, active && styles.badgeActive]}>
        <Text style={styles.badgeText}>{code}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{title}</Text>
          <View style={[styles.statusPill, active && styles.statusPillActive]}>
            <Text style={[styles.statusText, active && styles.statusTextActive]}>
              {status}
            </Text>
          </View>
        </View>
        <Text style={styles.description}>{description}</Text>
        {actionLabel ? (
          <Text style={styles.actionLabel}>{actionLabel}</Text>
        ) : null}
      </View>
    </>
  );

  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${title} – ${status}`}
        onPress={onPress}
        style={({ pressed }) => [
          styles.card,
          active && styles.cardActive,
          pressed && styles.cardPressed,
        ]}
      >
        {cardContent}
      </Pressable>
    );
  }

  return <View style={styles.card}>{cardContent}</View>;
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  cardActive: {
    borderColor: colors.accent,
    borderWidth: 1.5,
  },
  cardPressed: {
    opacity: 0.9,
    backgroundColor: colors.surfaceMuted,
  },
  badge: {
    width: 42,
    height: 42,
    borderRadius: radii.sm,
    backgroundColor: colors.pitchDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeActive: {
    backgroundColor: colors.pitchMid,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  badgeText: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    flexShrink: 1,
  },
  statusPill: {
    backgroundColor: colors.accentSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radii.pill,
  },
  statusPillActive: {
    backgroundColor: colors.pitchDark,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.accentDark,
  },
  statusTextActive: {
    color: colors.accent,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  actionLabel: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: '700',
    color: colors.pitchMid,
  },
});
