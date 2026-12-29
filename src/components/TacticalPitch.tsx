import { useState } from 'react';
import {
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { getShortPlayerName } from '../features/players/constants';
import {
  FormationDefinition,
  FormationSlot,
  LineupAssignments,
  Player,
} from '../types/player';
import { colors, radii, spacing } from '../utils/theme';

interface TacticalPitchProps {
  formation: FormationDefinition;
  lineup: LineupAssignments;
  players: Player[];
  selectedPlayerId: number | null;
  swapMode: boolean;
  onPressPlayer: (player: Player, slot: FormationSlot) => void;
  onPressEmptySlot: (slot: FormationSlot) => void;
}

const STRIPE_COUNT = 10;

export function TacticalPitch({
  formation,
  lineup,
  players,
  selectedPlayerId,
  swapMode,
  onPressPlayer,
  onPressEmptySlot,
}: TacticalPitchProps) {
  const [pitchWidth, setPitchWidth] = useState(0);

  const playerMap = new Map(players.map((player) => [player.id, player]));

  // Keep proportions balanced across narrow phones and wider screens
  const computedHeight =
    pitchWidth > 0
      ? Math.min(Math.max(Math.round(pitchWidth * 1.38), 390), 540)
      : 450;

  const isCompact = pitchWidth > 0 && pitchWidth < 335;
  const tokenSize = isCompact ? 38 : 42;
  const tokenBoxWidth = isCompact ? 68 : 78;
  const tokenBoxHeight = tokenSize + 24;

  function handleLayout(event: LayoutChangeEvent) {
    const nextWidth = Math.round(event.nativeEvent.layout.width);
    if (nextWidth > 0 && nextWidth !== pitchWidth) {
      setPitchWidth(nextWidth);
    }
  }

  const isAnySelectionActive = selectedPlayerId !== null || swapMode;

  return (
    <View style={styles.outerFrame}>
      <View
        onLayout={handleLayout}
        style={[styles.pitch, { height: computedHeight }]}
      >
        {/* Grass mowing stripes */}
        <View pointerEvents="none" style={styles.stripesLayer}>
          {Array.from({ length: STRIPE_COUNT }).map((_, index) => (
            <View
              key={index}
              style={[
                styles.stripe,
                index % 2 === 0 ? styles.stripeDark : styles.stripeLight,
              ]}
            />
          ))}
        </View>

        {/* Pitch lines and markings */}
        <View pointerEvents="none" style={styles.fieldBorder}>
          {/* Top goal frame */}
          <View style={[styles.goalFrame, styles.goalFrameTop]} />
          {/* Top penalty box */}
          <View style={[styles.penaltyBox, styles.penaltyBoxTop]}>
            <View style={[styles.goalArea, styles.goalAreaTop]} />
            <View style={[styles.penaltySpot, styles.penaltySpotTop]} />
          </View>
          <View style={[styles.penaltyArc, styles.penaltyArcTop]} />

          {/* Halfway line and center circle */}
          <View style={styles.halfwayLine} />
          <View style={styles.centerCircle} />
          <View style={styles.centerSpot} />

          {/* Bottom penalty box */}
          <View style={[styles.penaltyBox, styles.penaltyBoxBottom]}>
            <View style={[styles.goalArea, styles.goalAreaBottom]} />
            <View style={[styles.penaltySpot, styles.penaltySpotBottom]} />
          </View>
          <View style={[styles.penaltyArc, styles.penaltyArcBottom]} />
          {/* Bottom goal frame */}
          <View style={[styles.goalFrame, styles.goalFrameBottom]} />

          {/* Corner arcs */}
          <View style={[styles.cornerArc, styles.cornerTopLeft]} />
          <View style={[styles.cornerArc, styles.cornerTopRight]} />
          <View style={[styles.cornerArc, styles.cornerBottomLeft]} />
          <View style={[styles.cornerArc, styles.cornerBottomRight]} />

          {/* Subtle watermark badge */}
          <View style={styles.formationWatermark}>
            <Text style={styles.formationWatermarkText}>{formation.label}</Text>
          </View>
        </View>

        {/* Player tokens positioned from formation coordinates */}
        {pitchWidth > 0
          ? formation.slots.map((slot) => {
              const assignedPlayerId = lineup[slot.id] ?? null;
              const player =
                assignedPlayerId !== null
                  ? playerMap.get(assignedPlayerId)
                  : undefined;

              const centerX = (slot.x / 100) * pitchWidth;
              const centerY = (slot.y / 100) * computedHeight;

              // Center the circle itself on (centerX, centerY)
              const left = Math.max(
                2,
                Math.min(
                  pitchWidth - tokenBoxWidth - 2,
                  centerX - tokenBoxWidth / 2
                )
              );
              const top = Math.max(
                6,
                Math.min(
                  computedHeight - tokenBoxHeight - 4,
                  centerY - tokenSize / 2
                )
              );

              if (!player) {
                const isTarget = selectedPlayerId !== null;
                return (
                  <Pressable
                    key={slot.id}
                    accessibilityRole="button"
                    accessibilityLabel={`Prazno mesto ${slot.label}`}
                    onPress={() => onPressEmptySlot(slot)}
                    style={({ pressed }) => [
                      styles.tokenWrapper,
                      { left, top, width: tokenBoxWidth },
                      pressed && styles.tokenPressed,
                    ]}
                  >
                    <View
                      style={[
                        styles.emptyCircle,
                        {
                          width: tokenSize,
                          height: tokenSize,
                          borderRadius: tokenSize / 2,
                        },
                        isTarget && styles.emptyCircleTarget,
                      ]}
                    >
                      <Text style={styles.emptyPlus}>+</Text>
                    </View>
                    <View style={styles.emptyLabelPill}>
                      <Text style={styles.emptyLabelText}>{slot.label}</Text>
                    </View>
                  </Pressable>
                );
              }

              const isSelected = selectedPlayerId === player.id;
              const isGoalkeeperSlot =
                slot.role === 'GOALKEEPER' || player.position === 'GOALKEEPER';
              const isSwapCandidate =
                isAnySelectionActive && !isSelected && selectedPlayerId !== null;

              return (
                <Pressable
                  key={slot.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${player.firstName} ${player.lastName}, številka ${player.shirtNumber}, položaj ${slot.label}`}
                  accessibilityState={{ selected: isSelected }}
                  onPress={() => onPressPlayer(player, slot)}
                  style={({ pressed }) => [
                    styles.tokenWrapper,
                    { left, top, width: tokenBoxWidth },
                    isSelected && styles.tokenWrapperSelected,
                    pressed && styles.tokenPressed,
                  ]}
                >
                  <View
                    style={[
                      styles.playerCircle,
                      {
                        width: tokenSize,
                        height: tokenSize,
                        borderRadius: tokenSize / 2,
                      },
                      isGoalkeeperSlot
                        ? styles.gkCircle
                        : styles.outfieldCircle,
                      isSwapCandidate && styles.candidateCircle,
                      isSelected && styles.selectedCircle,
                    ]}
                  >
                    <Text
                      style={[
                        styles.shirtNumberText,
                        isCompact && styles.shirtNumberTextCompact,
                        isGoalkeeperSlot && styles.gkNumberText,
                      ]}
                    >
                      {player.shirtNumber}
                    </Text>

                    {isAnySelectionActive ? (
                      <View
                        style={[
                          styles.roleCornerTag,
                          isSelected && styles.roleCornerTagSelected,
                        ]}
                      >
                        <Text
                          style={[
                            styles.roleCornerText,
                            isSelected && styles.roleCornerTextSelected,
                          ]}
                        >
                          {slot.label}
                        </Text>
                      </View>
                    ) : null}
                  </View>

                  <View
                    style={[
                      styles.namePill,
                      isSelected && styles.namePillSelected,
                    ]}
                  >
                    <Text
                      numberOfLines={1}
                      ellipsizeMode="tail"
                      style={[
                        styles.nameText,
                        isCompact && styles.nameTextCompact,
                        isSelected && styles.nameTextSelected,
                      ]}
                    >
                      {getShortPlayerName(player)}
                    </Text>
                  </View>
                </Pressable>
              );
            })
          : null}
      </View>
    </View>
  );
}

const LINE_WIDTH = 1.5;

const styles = StyleSheet.create({
  outerFrame: {
    backgroundColor: colors.pitchDark,
    borderRadius: radii.lg,
    padding: 8,
    borderWidth: 1.5,
    borderColor: 'rgba(34, 197, 94, 0.35)',
    shadowColor: '#041A13',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 12,
    elevation: 6,
  },
  pitch: {
    width: '100%',
    borderRadius: radii.md,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: colors.pitchGrassDark,
  },
  stripesLayer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    flexDirection: 'column',
  },
  stripe: {
    flex: 1,
  },
  stripeDark: {
    backgroundColor: colors.pitchGrassDark,
  },
  stripeLight: {
    backgroundColor: colors.pitchGrassLight,
  },
  fieldBorder: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    margin: 6,
    borderWidth: LINE_WIDTH,
    borderColor: colors.pitchMarking,
    borderRadius: 6,
  },
  goalFrame: {
    position: 'absolute',
    alignSelf: 'center',
    width: '20%',
    height: 7,
    borderColor: 'rgba(255, 255, 255, 0.85)',
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
  },
  goalFrameTop: {
    top: -1,
    borderBottomWidth: LINE_WIDTH,
    borderLeftWidth: LINE_WIDTH,
    borderRightWidth: LINE_WIDTH,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  goalFrameBottom: {
    bottom: -1,
    borderTopWidth: LINE_WIDTH,
    borderLeftWidth: LINE_WIDTH,
    borderRightWidth: LINE_WIDTH,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  penaltyBox: {
    position: 'absolute',
    alignSelf: 'center',
    width: '56%',
    height: '17%',
    borderColor: colors.pitchMarking,
  },
  penaltyBoxTop: {
    top: -1,
    borderBottomWidth: LINE_WIDTH,
    borderLeftWidth: LINE_WIDTH,
    borderRightWidth: LINE_WIDTH,
  },
  penaltyBoxBottom: {
    bottom: -1,
    borderTopWidth: LINE_WIDTH,
    borderLeftWidth: LINE_WIDTH,
    borderRightWidth: LINE_WIDTH,
  },
  goalArea: {
    position: 'absolute',
    alignSelf: 'center',
    width: '48%',
    height: '36%',
    borderColor: colors.pitchMarking,
  },
  goalAreaTop: {
    top: 0,
    borderBottomWidth: LINE_WIDTH,
    borderLeftWidth: LINE_WIDTH,
    borderRightWidth: LINE_WIDTH,
  },
  goalAreaBottom: {
    bottom: 0,
    borderTopWidth: LINE_WIDTH,
    borderLeftWidth: LINE_WIDTH,
    borderRightWidth: LINE_WIDTH,
  },
  penaltySpot: {
    position: 'absolute',
    alignSelf: 'center',
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.pitchMarking,
  },
  penaltySpotTop: {
    bottom: '30%',
  },
  penaltySpotBottom: {
    top: '30%',
  },
  penaltyArc: {
    position: 'absolute',
    alignSelf: 'center',
    width: '22%',
    height: 22,
    borderColor: colors.pitchMarking,
  },
  penaltyArcTop: {
    top: '16.8%',
    borderBottomWidth: LINE_WIDTH,
    borderLeftWidth: LINE_WIDTH,
    borderRightWidth: LINE_WIDTH,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  penaltyArcBottom: {
    bottom: '16.8%',
    borderTopWidth: LINE_WIDTH,
    borderLeftWidth: LINE_WIDTH,
    borderRightWidth: LINE_WIDTH,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },
  halfwayLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '50%',
    height: LINE_WIDTH,
    backgroundColor: colors.pitchMarking,
  },
  centerCircle: {
    position: 'absolute',
    alignSelf: 'center',
    top: '50%',
    marginTop: -42,
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: LINE_WIDTH,
    borderColor: colors.pitchMarking,
  },
  centerSpot: {
    position: 'absolute',
    alignSelf: 'center',
    top: '50%',
    marginTop: -3.5,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.pitchMarking,
  },
  cornerArc: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderColor: colors.pitchMarking,
  },
  cornerTopLeft: {
    top: -1,
    left: -1,
    borderBottomWidth: LINE_WIDTH,
    borderRightWidth: LINE_WIDTH,
    borderBottomRightRadius: 14,
  },
  cornerTopRight: {
    top: -1,
    right: -1,
    borderBottomWidth: LINE_WIDTH,
    borderLeftWidth: LINE_WIDTH,
    borderBottomLeftRadius: 14,
  },
  cornerBottomLeft: {
    bottom: -1,
    left: -1,
    borderTopWidth: LINE_WIDTH,
    borderRightWidth: LINE_WIDTH,
    borderTopRightRadius: 14,
  },
  cornerBottomRight: {
    bottom: -1,
    right: -1,
    borderTopWidth: LINE_WIDTH,
    borderLeftWidth: LINE_WIDTH,
    borderTopLeftRadius: 14,
  },
  formationWatermark: {
    position: 'absolute',
    left: 10,
    top: 8,
    backgroundColor: 'rgba(11, 61, 46, 0.55)',
    borderRadius: radii.pill,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
  },
  formationWatermarkText: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  tokenWrapper: {
    position: 'absolute',
    alignItems: 'center',
    gap: 3,
    zIndex: 2,
  },
  tokenWrapperSelected: {
    zIndex: 20,
    transform: [{ scale: 1.07 }],
  },
  tokenPressed: {
    opacity: 0.86,
  },
  playerCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 4,
    elevation: 4,
    position: 'relative',
  },
  outfieldCircle: {
    backgroundColor: colors.pitchDark,
    borderColor: colors.accent,
  },
  gkCircle: {
    backgroundColor: '#78350F',
    borderColor: colors.gold,
  },
  candidateCircle: {
    borderColor: '#BBF7D0',
    borderWidth: 2.5,
  },
  selectedCircle: {
    borderColor: '#FACC15',
    borderWidth: 3,
    shadowColor: '#FACC15',
    shadowOpacity: 0.55,
    shadowRadius: 8,
    elevation: 8,
  },
  shirtNumberText: {
    color: colors.textOnDark,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  shirtNumberTextCompact: {
    fontSize: 14,
  },
  gkNumberText: {
    color: '#FEF3C7',
  },
  roleCornerTag: {
    position: 'absolute',
    top: -6,
    right: -8,
    backgroundColor: colors.surface,
    borderRadius: radii.pill,
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderWidth: 1,
    borderColor: colors.pitchDark,
  },
  roleCornerTagSelected: {
    backgroundColor: '#FACC15',
    borderColor: colors.pitchDark,
  },
  roleCornerText: {
    color: colors.pitchDark,
    fontSize: 8,
    fontWeight: '800',
  },
  roleCornerTextSelected: {
    color: colors.pitchDark,
  },
  namePill: {
    backgroundColor: 'rgba(8, 34, 25, 0.88)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    maxWidth: '100%',
  },
  namePillSelected: {
    backgroundColor: '#FACC15',
    borderColor: colors.pitchDark,
  },
  nameText: {
    color: colors.textOnDark,
    fontSize: 10.5,
    fontWeight: '700',
    textAlign: 'center',
  },
  nameTextCompact: {
    fontSize: 9.5,
  },
  nameTextSelected: {
    color: colors.pitchDark,
    fontWeight: '800',
  },
  emptyCircle: {
    backgroundColor: 'rgba(11, 61, 46, 0.45)',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: 'rgba(255, 255, 255, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyCircleTarget: {
    backgroundColor: 'rgba(34, 197, 94, 0.35)',
    borderColor: '#FACC15',
    borderWidth: 2,
  },
  emptyPlus: {
    color: colors.textOnDark,
    fontSize: 19,
    fontWeight: '700',
    marginTop: -1,
  },
  emptyLabelPill: {
    backgroundColor: 'rgba(8, 34, 25, 0.72)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  emptyLabelText: {
    color: 'rgba(255, 255, 255, 0.86)',
    fontSize: 10,
    fontWeight: '700',
  },
});
