import {
  Platform,
  Pressable,
  ScrollView,
  StatusBar as NativeStatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { InfoCard } from '../components/InfoCard';
import { formatPlayerCount } from '../features/players/constants';
import { PlannedModule } from '../types/app';
import { colors, radii, spacing } from '../utils/theme';

interface HomeScreenProps {
  playerCount: number;
  onOpenPlayers: () => void;
}

const PLANNED_MODULES: PlannedModule[] = [
  {
    id: 'players',
    code: 'IG',
    title: 'Igralci',
    description: 'Urejanje seznama igralcev, številk dresov, igralnih položajev in opomb.',
    status: 'Na voljo',
  },
  {
    id: 'lineups',
    code: 'PO',
    title: 'Postave',
    description: 'Sestavljanje začetnih postav v formacijah 4-4-2, 4-3-3 in 3-5-2.',
    status: 'V načrtu',
  },
  {
    id: 'tactics',
    code: 'TA',
    title: 'Taktike',
    description: 'Priprava in shranjevanje taktičnih zamisli ter navodil za ekipo.',
    status: 'V načrtu',
  },
  {
    id: 'matches',
    code: 'TE',
    title: 'Tekme',
    description: 'Beleženje nasprotnikov, datumov in rezultatov tekem skozi sezono.',
    status: 'V načrtu',
  },
];

const TOP_INSET = Platform.OS === 'android' ? (NativeStatusBar.currentHeight ?? 24) : 48;

export function HomeScreen({ playerCount, onOpenPlayers }: HomeScreenProps) {
  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <View style={styles.pitchHalfLine} />
          <View style={styles.pitchCenterCircle} />
          <View style={styles.pitchCornerBox} />

          <View style={styles.heroContent}>
            <View style={styles.eyebrowPill}>
              <View style={styles.eyebrowDot} />
              <Text style={styles.eyebrowText}>TRENERSKI PRIPOMOČEK</Text>
            </View>

            <Text style={styles.heroTitle}>FootyCoachZone</Text>

            <Text style={styles.heroDescription}>
              Mobilna aplikacija za nogometne trenerje, ki omogoča pregledno
              organizacijo ekipe, postav, taktik in tekem na enem mestu.
            </Text>

            <View style={styles.taglineRow}>
              <Text style={styles.taglineText}>
                Načrtuj ekipo  •  Pripravi taktiko  •  Vodi tekme
              </Text>
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Odpri modul Igralci"
              onPress={onOpenPlayers}
              style={({ pressed }) => [
                styles.heroCta,
                pressed && styles.heroCtaPressed,
              ]}
            >
              <Text style={styles.heroCtaText}>Odpri Igralce</Text>
              <Text style={styles.heroCtaMeta}>
                {formatPlayerCount(playerCount)} →
              </Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Moduli aplikacije</Text>
            <Text style={styles.sectionSubtitle}>
              Modul Igralci je pripravljen za uporabo; preostale module bomo
              dodajali postopoma.
            </Text>
          </View>

          <View style={styles.cardList}>
            {PLANNED_MODULES.map((moduleItem) => {
              const isPlayersModule = moduleItem.id === 'players';
              return (
                <InfoCard
                  key={moduleItem.id}
                  code={moduleItem.code}
                  title={moduleItem.title}
                  description={moduleItem.description}
                  status={moduleItem.status}
                  active={isPlayersModule}
                  onPress={isPlayersModule ? onOpenPlayers : undefined}
                  actionLabel={
                    isPlayersModule
                      ? `Odpri modul · ${formatPlayerCount(playerCount)} →`
                      : undefined
                  }
                />
              );
            })}
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>Osnovna različica projekta</Text>
          <Text style={styles.footerText}>
            React Native  •  Expo  •  TypeScript
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  hero: {
    backgroundColor: colors.pitchDark,
    paddingTop: TOP_INSET + spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    borderBottomLeftRadius: radii.lg,
    borderBottomRightRadius: radii.lg,
    overflow: 'hidden',
    position: 'relative',
  },
  pitchHalfLine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: '24%',
    width: 1.5,
    backgroundColor: colors.pitchLine,
  },
  pitchCenterCircle: {
    position: 'absolute',
    right: -36,
    top: '28%',
    width: 148,
    height: 148,
    borderRadius: 74,
    borderWidth: 1.5,
    borderColor: colors.pitchLine,
  },
  pitchCornerBox: {
    position: 'absolute',
    left: -24,
    bottom: -36,
    width: 110,
    height: 110,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.pitchLine,
  },
  heroContent: {
    gap: spacing.sm,
  },
  eyebrowPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.pitchMid,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.35)',
  },
  eyebrowDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.accent,
  },
  eyebrowText: {
    color: colors.textOnDark,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  heroTitle: {
    color: colors.textOnDark,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  heroDescription: {
    color: colors.textOnDarkMuted,
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 340,
  },
  taglineRow: {
    marginTop: spacing.xs,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.pitchLine,
  },
  taglineText: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '600',
  },
  heroCta: {
    marginTop: spacing.xs,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.xs,
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.md,
    paddingVertical: 11,
    borderRadius: radii.sm,
  },
  heroCtaPressed: {
    opacity: 0.88,
  },
  heroCtaText: {
    color: colors.pitchDark,
    fontSize: 14,
    fontWeight: '800',
  },
  heroCtaMeta: {
    color: colors.pitchDark,
    fontSize: 13,
    fontWeight: '600',
    opacity: 0.82,
  },
  section: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    gap: spacing.md,
  },
  sectionHeader: {
    gap: 4,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  sectionSubtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  cardList: {
    gap: spacing.sm,
  },
  footer: {
    marginTop: spacing.xl,
    marginHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    gap: 4,
  },
  footerTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  footerText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
