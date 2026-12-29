import { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { PLAYER_POSITIONS } from '../features/players/constants';
import {
  parseShirtNumber,
  validatePlayerForm,
} from '../features/players/validation';
import {
  Player,
  PlayerFormValues,
  PlayerPosition,
  PlayerValidationErrors,
} from '../types/player';
import { colors, radii, spacing } from '../utils/theme';

interface PlayerFormModalProps {
  visible: boolean;
  editingPlayer: Player | null;
  existingPlayers: Player[];
  onClose: () => void;
  onSave: (data: Omit<Player, 'id'>) => void;
}

const EMPTY_FORM: PlayerFormValues = {
  firstName: '',
  lastName: '',
  shirtNumber: '',
  position: 'MIDFIELDER',
  notes: '',
};

export function PlayerFormModal({
  visible,
  editingPlayer,
  existingPlayers,
  onClose,
  onSave,
}: PlayerFormModalProps) {
  const [values, setValues] = useState<PlayerFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<PlayerValidationErrors>({});

  useEffect(() => {
    if (!visible) {
      return;
    }

    if (editingPlayer) {
      setValues({
        firstName: editingPlayer.firstName,
        lastName: editingPlayer.lastName,
        shirtNumber: String(editingPlayer.shirtNumber),
        position: editingPlayer.position,
        notes: editingPlayer.notes ?? '',
      });
    } else {
      setValues(EMPTY_FORM);
    }

    setErrors({});
  }, [visible, editingPlayer]);

  function updateField<K extends keyof PlayerFormValues>(
    field: K,
    value: PlayerFormValues[K]
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit() {
    const result = validatePlayerForm(
      values,
      existingPlayers,
      editingPlayer?.id ?? null
    );

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    const shirtNumber = parseShirtNumber(values.shirtNumber);
    if (shirtNumber === null) {
      return;
    }

    const trimmedNotes = values.notes.trim();
    onSave({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      shirtNumber,
      position: values.position,
      notes: trimmedNotes ? trimmedNotes : undefined,
    });
  }

  const isEditing = editingPlayer !== null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.backdrop}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Pressable style={styles.backdropTouch} onPress={onClose} />

        <View style={styles.sheet}>
          <View style={styles.header}>
            <View style={styles.headerTextWrap}>
              <Text style={styles.headerTitle}>
                {isEditing ? 'Uredi igralca' : 'Dodaj igralca'}
              </Text>
              <Text style={styles.headerSubtitle}>
                {isEditing
                  ? 'Posodobi podatke izbranega igralca.'
                  : 'Vnesi osnovne podatke novega igralca v ekipi.'}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Zapri obrazec"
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
            contentContainerStyle={styles.formContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Ime *</Text>
              <TextInput
                value={values.firstName}
                onChangeText={(text) => updateField('firstName', text)}
                placeholder="npr. Jan"
                placeholderTextColor={colors.textSecondary}
                autoCapitalize="words"
                maxLength={40}
                style={[styles.input, errors.firstName && styles.inputError]}
              />
              {errors.firstName ? (
                <Text style={styles.errorText}>{errors.firstName}</Text>
              ) : null}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Priimek *</Text>
              <TextInput
                value={values.lastName}
                onChangeText={(text) => updateField('lastName', text)}
                placeholder="npr. Novak"
                placeholderTextColor={colors.textSecondary}
                autoCapitalize="words"
                maxLength={40}
                style={[styles.input, errors.lastName && styles.inputError]}
              />
              {errors.lastName ? (
                <Text style={styles.errorText}>{errors.lastName}</Text>
              ) : null}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Številka dresa (1–99) *</Text>
              <TextInput
                value={values.shirtNumber}
                onChangeText={(text) => updateField('shirtNumber', text)}
                placeholder="npr. 10"
                placeholderTextColor={colors.textSecondary}
                keyboardType="number-pad"
                maxLength={2}
                style={[styles.input, errors.shirtNumber && styles.inputError]}
              />
              {errors.shirtNumber ? (
                <Text style={styles.errorText}>{errors.shirtNumber}</Text>
              ) : null}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Položaj *</Text>
              <View style={styles.positionGrid}>
                {PLAYER_POSITIONS.map((option) => {
                  const selected = values.position === option.value;
                  return (
                    <Pressable
                      key={option.value}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                      onPress={() =>
                        updateField('position', option.value as PlayerPosition)
                      }
                      style={[
                        styles.positionOption,
                        selected && styles.positionOptionSelected,
                      ]}
                    >
                      <Text
                        style={[
                          styles.positionOptionCode,
                          selected && styles.positionOptionCodeSelected,
                        ]}
                      >
                        {option.shortLabel}
                      </Text>
                      <Text
                        style={[
                          styles.positionOptionLabel,
                          selected && styles.positionOptionLabelSelected,
                        ]}
                      >
                        {option.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
              {errors.position ? (
                <Text style={styles.errorText}>{errors.position}</Text>
              ) : null}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Opombe (neobvezno)</Text>
              <TextInput
                value={values.notes}
                onChangeText={(text) => updateField('notes', text)}
                placeholder="npr. Levičar, dober pri prekinitvah"
                placeholderTextColor={colors.textSecondary}
                multiline
                numberOfLines={3}
                maxLength={200}
                textAlignVertical="top"
                style={[
                  styles.input,
                  styles.textArea,
                  errors.notes && styles.inputError,
                ]}
              />
              {errors.notes ? (
                <Text style={styles.errorText}>{errors.notes}</Text>
              ) : null}
            </View>

            <View style={styles.actions}>
              <Pressable
                accessibilityRole="button"
                onPress={onClose}
                style={({ pressed }) => [
                  styles.footerButton,
                  styles.cancelButton,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text style={styles.cancelButtonText}>Prekliči</Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                onPress={handleSubmit}
                style={({ pressed }) => [
                  styles.footerButton,
                  styles.saveButton,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text style={styles.saveButtonText}>
                  {isEditing ? 'Shrani spremembe' : 'Dodaj igralca'}
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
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
    maxHeight: '90%',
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
    fontSize: 20,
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
  formContent: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.xl + 8,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 11,
    fontSize: 15,
    color: colors.textPrimary,
  },
  inputError: {
    borderColor: colors.danger,
  },
  textArea: {
    minHeight: 76,
  },
  errorText: {
    color: colors.danger,
    fontSize: 12,
    fontWeight: '600',
  },
  positionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  positionOption: {
    flexBasis: '47%',
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 10,
  },
  positionOptionSelected: {
    backgroundColor: colors.pitchDark,
    borderColor: colors.accent,
  },
  positionOptionCode: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.pitchMid,
  },
  positionOptionCodeSelected: {
    color: colors.accent,
  },
  positionOptionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  positionOptionLabelSelected: {
    color: colors.textOnDark,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  footerButton: {
    flex: 1,
    minHeight: 46,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  cancelButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  saveButton: {
    backgroundColor: colors.pitchDark,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  cancelButtonText: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  saveButtonText: {
    color: colors.accent,
    fontSize: 15,
    fontWeight: '800',
  },
});
