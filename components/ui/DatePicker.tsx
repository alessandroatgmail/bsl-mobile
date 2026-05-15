// components/ui/DatePicker.tsx
// Cross-platform date picker:
// - Web: text input with automatic DD/MM/YYYY mask
// - Mobile: custom modal with month/year selectors + day grid

import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Modal,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BRAND_ORANGE, BRAND_GOLD, BRAND_DARK } from "@/styles/auth.styles";

interface DatePickerProps {
  label: string;
  value: string;           // YYYY-MM-DD (Django format)
  onChange: (date: string) => void;
  error?: string;
  required?: boolean;
  maximumDate?: Date;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatDisplay(date: Date): string {
  const d = String(date.getDate()).padStart(2, "0");
  const m = String(date.getMonth() + 1).padStart(2, "0");
  return `${d}/${m}/${date.getFullYear()}`;
}

function formatISO(y: number, m: number, d: number): string {
  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

function parseISO(value: string): { y: number; m: number; d: number } | null {
  if (!value) return null;
  const [y, m, d] = value.split("-").map(Number);
  return { y, m, d };
}

function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

const MONTHS = [
  "Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno",
  "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre",
];

// ── Web: masked text input ────────────────────────────────────────────────────

function WebDateInput({ label, value, onChange, error, required }: DatePickerProps) {
  // Internal display value in DD/MM/YYYY format
  const parsed = parseISO(value);
  const [display, setDisplay] = useState(
    parsed ? `${String(parsed.d).padStart(2, "0")}/${String(parsed.m).padStart(2, "0")}/${parsed.y}` : ""
  );

  function handleChange(text: string) {
    // Remove all non-digits
    const digits = text.replace(/\D/g, "");

    // Apply mask: DD/MM/YYYY
    let masked = "";
    if (digits.length > 0) masked += digits.slice(0, 2);
    if (digits.length > 2) masked += "/" + digits.slice(2, 4);
    if (digits.length > 4) masked += "/" + digits.slice(4, 8);

    setDisplay(masked);

    // If complete date, convert to ISO and notify parent
    if (digits.length === 8) {
      const d = parseInt(digits.slice(0, 2));
      const m = parseInt(digits.slice(2, 4));
      const y = parseInt(digits.slice(4, 8));
      if (d >= 1 && d <= 31 && m >= 1 && m <= 12 && y >= 1900) {
        onChange(formatISO(y, m, d));
      }
    }
  }

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>
        {label}{required && <Text style={styles.required}> *</Text>}
      </Text>
      <TextInput
        style={[styles.input, !!error && styles.inputError]}
        value={display}
        onChangeText={handleChange}
        placeholder="GG/MM/AAAA"
        placeholderTextColor="#9ca3af"
        keyboardType="numeric"
        maxLength={10}
      />
      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

// ── Mobile: custom modal picker ───────────────────────────────────────────────

function MobileDatePicker({ label, value, onChange, error, required, maximumDate = new Date() }: DatePickerProps) {
  const maxYear = maximumDate.getFullYear();
  const minYear = 1920;

  const parsed = parseISO(value);
  const today = new Date();

  const [show, setShow] = useState(false);
  const [year, setYear] = useState(parsed?.y ?? today.getFullYear() - 25);
  const [month, setMonth] = useState(parsed?.m ?? today.getMonth() + 1);
  const [day, setDay] = useState(parsed?.d ?? today.getDate());

  // Also allow manual text input
  const [manualMode, setManualMode] = useState(false);
  const [manualText, setManualText] = useState(
    parsed ? `${String(parsed.d).padStart(2, "0")}/${String(parsed.m).padStart(2, "0")}/${parsed.y}` : ""
  );

  const totalDays = daysInMonth(year, month);

  function handleConfirm() {
    const safeDay = Math.min(day, totalDays);
    onChange(formatISO(year, month, safeDay));
    setShow(false);
  }

  function handleManualChange(text: string) {
    const digits = text.replace(/\D/g, "");
    let masked = "";
    if (digits.length > 0) masked += digits.slice(0, 2);
    if (digits.length > 2) masked += "/" + digits.slice(2, 4);
    if (digits.length > 4) masked += "/" + digits.slice(4, 8);
    setManualText(masked);

    if (digits.length === 8) {
      const d = parseInt(digits.slice(0, 2));
      const m = parseInt(digits.slice(2, 4));
      const y = parseInt(digits.slice(4, 8));
      if (d >= 1 && d <= 31 && m >= 1 && m <= 12 && y >= minYear && y <= maxYear) {
        setDay(d); setMonth(m); setYear(y);
        onChange(formatISO(y, m, d));
      }
    }
  }

  const displayValue = parsed
    ? formatDisplay(new Date(parsed.y, parsed.m - 1, parsed.d))
    : null;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>
        {label}{required && <Text style={styles.required}> *</Text>}
      </Text>

      {/* Tappable field */}
      <TouchableOpacity
        style={[styles.input, !!error && styles.inputError]}
        onPress={() => setShow(true)}
        activeOpacity={0.7}
      >
        <Text style={[styles.valueText, !displayValue && styles.placeholder]}>
          {displayValue ?? "GG/MM/AAAA"}
        </Text>
        <Ionicons name="calendar-outline" size={18} color="#9ca3af" />
      </TouchableOpacity>

      {!!error && <Text style={styles.errorText}>{error}</Text>}

      {/* Modal picker */}
      <Modal visible={show} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>

            {/* Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Seleziona data</Text>
              <TouchableOpacity onPress={() => setShow(false)}>
                <Ionicons name="close" size={22} color={BRAND_DARK} />
              </TouchableOpacity>
            </View>

            {/* Toggle manual input */}
            <TouchableOpacity
              style={styles.manualToggle}
              onPress={() => setManualMode(m => !m)}
            >
              <Text style={styles.manualToggleText}>
                {manualMode ? "📅 Usa il selettore" : "⌨️ Inserisci manualmente"}
              </Text>
            </TouchableOpacity>

            {manualMode ? (
              // Manual text input with mask
              <View style={styles.manualInputWrapper}>
                <TextInput
                  style={styles.manualInput}
                  value={manualText}
                  onChangeText={handleManualChange}
                  placeholder="GG/MM/AAAA"
                  placeholderTextColor="#9ca3af"
                  keyboardType="numeric"
                  maxLength={10}
                  autoFocus
                />
              </View>
            ) : (
              <>
                {/* Year selector */}
                <View style={styles.selectorRow}>
                  <TouchableOpacity
                    onPress={() => setYear(y => Math.max(minYear, y - 1))}
                    style={styles.arrowBtn}
                  >
                    <Ionicons name="chevron-back" size={20} color={BRAND_DARK} />
                  </TouchableOpacity>

                  {/* Year scroll */}
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.yearScroll}
                  >
                    {Array.from({ length: maxYear - minYear + 1 }, (_, i) => minYear + i)
                      .reverse()
                      .map(y => (
                        <TouchableOpacity
                          key={y}
                          style={[styles.yearChip, y === year && styles.chipSelected]}
                          onPress={() => setYear(y)}
                        >
                          <Text style={[styles.chipText, y === year && styles.chipTextSelected]}>
                            {y}
                          </Text>
                        </TouchableOpacity>
                      ))}
                  </ScrollView>

                  <TouchableOpacity
                    onPress={() => setYear(y => Math.min(maxYear, y + 1))}
                    style={styles.arrowBtn}
                  >
                    <Ionicons name="chevron-forward" size={20} color={BRAND_DARK} />
                  </TouchableOpacity>
                </View>

                {/* Month selector */}
                <View style={styles.monthGrid}>
                  {MONTHS.map((name, i) => (
                    <TouchableOpacity
                      key={i}
                      style={[styles.monthChip, (i + 1) === month && styles.chipSelected]}
                      onPress={() => setMonth(i + 1)}
                    >
                      <Text style={[styles.monthText, (i + 1) === month && styles.chipTextSelected]}>
                        {name.slice(0, 3)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Day grid */}
                <View style={styles.dayGrid}>
                  {Array.from({ length: totalDays }, (_, i) => i + 1).map(d => (
                    <TouchableOpacity
                      key={d}
                      style={[styles.dayChip, d === day && styles.chipSelected]}
                      onPress={() => setDay(d)}
                    >
                      <Text style={[styles.dayText, d === day && styles.chipTextSelected]}>
                        {String(d).padStart(2, "0")}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </>
            )}

            {/* Confirm button */}
            <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
              <Text style={styles.confirmText}>Conferma</Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>
    </View>
  );
}

// ── Export: platform-aware ────────────────────────────────────────────────────

export function DatePicker(props: DatePickerProps) {
  if (Platform.OS === "web") return <WebDateInput {...props} />;
  return <MobileDatePicker {...props} />;
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  wrapper: { marginBottom: 16 },

  label: { fontSize: 14, fontWeight: "500", color: BRAND_DARK, marginBottom: 6 },
  required: { color: "#dc2626" },

  input: {
    borderWidth: 1,
    borderColor: `${BRAND_GOLD}99`,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: "#fafafa",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  inputError: { borderColor: "#dc2626" },
  valueText: { fontSize: 15, color: BRAND_DARK },
  placeholder: { color: "#9ca3af" },
  errorText: { fontSize: 12, color: "#dc2626", marginTop: 4 },

  // ── Modal ──────────────────────────────────────
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalCard: {
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 36,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  modalTitle: { fontSize: 17, fontWeight: "700", color: BRAND_DARK },

  manualToggle: { alignSelf: "flex-end", marginBottom: 12 },
  manualToggleText: { fontSize: 13, color: BRAND_ORANGE, fontWeight: "500" },

  manualInputWrapper: { marginBottom: 16 },
  manualInput: {
    borderWidth: 1,
    borderColor: `${BRAND_GOLD}99`,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 18,
    color: BRAND_DARK,
    textAlign: "center",
    letterSpacing: 2,
  },

  // ── Year selector ──────────────────────────────
  selectorRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  arrowBtn: { padding: 4 },
  yearScroll: { paddingHorizontal: 4, gap: 6 },
  yearChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#f3f4f6",
  },

  // ── Month grid ─────────────────────────────────
  monthGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 12,
  },
  monthChip: {
    width: "23%",
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
  },
  monthText: { fontSize: 13, color: BRAND_DARK },

  // ── Day grid ───────────────────────────────────
  dayGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 16,
  },
  dayChip: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
  },
  dayText: { fontSize: 13, color: BRAND_DARK },

  // ── Shared chip states ─────────────────────────
  chipSelected: { backgroundColor: BRAND_ORANGE },
  chipText: { fontSize: 14, color: BRAND_DARK },
  chipTextSelected: { color: "#ffffff", fontWeight: "600" },

  // ── Confirm ────────────────────────────────────
  confirmBtn: {
    backgroundColor: BRAND_ORANGE,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
  },
  confirmText: { color: "#ffffff", fontSize: 16, fontWeight: "600" },
});