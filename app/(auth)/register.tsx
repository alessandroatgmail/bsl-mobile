// app/(auth)/register.tsx
import { useState } from "react";
import { useRouter } from "expo-router";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import i18n from "@/constants/i18n";
import {
  authStyles,
  BRAND_ORANGE,
  BRAND_GOLD,
  BRAND_DARK,
  SCREEN_HEIGHT,
} from "@/styles/auth.styles";
import { CitySearch } from "@/components/ui/CitySearch";
import { DatePicker } from "@/components/ui/DatePicker";
import { CityResult } from "@/types/city.types";
import { ApiError } from "@/services/api";
import { authService, RegisterPayload } from "@/services/authService";

// ── Types ─────────────────────────────────────────────────────────────────────
interface FormData {
  name: string;
  surname: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  street: string;
  postcode: string;
  city: string;
  country: string;
  placeOfBirth: string;
  dateOfBirth: string;
  fiscalCode: string;
  acsiNumber: string;
  acsiExpirationDate: string;
  // City and country IDs sent to the backend (PrimaryKeyRelatedField)
  placeOfBirthId: number | null;
  cityId: number | null;
  countryId: number | null;
  termsAccepted: boolean;
  marketingConsent: boolean;
}

// ── Sub-components ────────────────────────────────────────────────────────────

function SectionTitle({ label }: { label: string }) {
  return (
    <View style={styles.sectionWrapper}>
      <Text style={styles.sectionTitle}>{label}</Text>
      <View style={styles.separator} />
    </View>
  );
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  required,
  secureTextEntry,
  keyboardType,
  editable = true,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "phone-pad" | "numeric";
  editable?: boolean;
}) {
  return (
    <View style={authStyles.fieldWrapper}>
      <Text style={authStyles.label}>
        {label}
        {required && <Text style={authStyles.required}> *</Text>}
      </Text>
      <TextInput
        style={[
          authStyles.input,
          !!error && authStyles.inputError,
          !editable && authStyles.inputReadOnly,
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9ca3af"
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType ?? "default"}
        autoCapitalize="none"
        autoCorrect={false}
        editable={editable}
      />
      {!!error && <Text style={authStyles.errorText}>{error}</Text>}
    </View>
  );
}

function CheckboxField({
  label,
  checked,
  onToggle,
  error,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
  error?: string;
}) {
  return (
    <View style={styles.checkboxWrapper}>
      <TouchableOpacity style={styles.checkboxRow} onPress={onToggle} activeOpacity={0.7}>
        <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
          {checked && <Ionicons name="checkmark" size={14} color="#ffffff" />}
        </View>
        <Text style={styles.checkboxLabel}>{label}</Text>
      </TouchableOpacity>
      {!!error && <Text style={authStyles.errorText}>{error}</Text>}
    </View>
  );
}

function InfoAlert({ message }: { message: string }) {
  return (
    <View style={styles.alertBox}>
      <Ionicons name="information-circle-outline" size={16} color="#6b7280" />
      <Text style={styles.alertText}>{message}</Text>
    </View>
  );
}

function SuccessScreen() {
  return (
    <View style={styles.successContainer}>
      <View style={styles.successCard}>
        <Ionicons name="checkmark-circle" size={64} color="#16a34a" />
        <Text style={styles.successTitle}>{i18n.t("register.successTitle")}</Text>
        <Text style={styles.successText}>{i18n.t("register.successMessage")}</Text>
        <Text style={styles.successSubtext}>{i18n.t("register.redirecting")}</Text>
      </View>
    </View>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function RegisterScreen() {
  const router = useRouter();

  const [formData, setFormData] = useState<FormData>({
    name: "", surname: "", email: "", phone: "",
    password: "", confirmPassword: "",
    street: "", postcode: "", city: "", country: "",
    placeOfBirth: "", dateOfBirth: "", fiscalCode: "",
    acsiNumber: "", acsiExpirationDate: "",
    isAcsiMember: false, termsAccepted: false, marketingConsent: false,
    placeOfBirthId: null, cityId: null, countryId: null,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function update<K extends keyof FormData>(field: K, value: FormData[K]) {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
  }

  function validate(): boolean {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!formData.name.trim()) e.name = i18n.t("register.errors.nameRequired");
    if (!formData.surname.trim()) e.surname = i18n.t("register.errors.surnameRequired");
    if (!formData.email.trim()) e.email = i18n.t("register.errors.emailRequired");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = i18n.t("register.errors.emailInvalid");
    if (!formData.phone.trim()) e.phone = i18n.t("register.errors.phoneRequired");
    if (!formData.password) e.password = i18n.t("register.errors.passwordRequired");
    else if (formData.password.length < 8) e.password = i18n.t("register.errors.passwordShort");
    if (formData.password !== formData.confirmPassword) e.confirmPassword = i18n.t("register.errors.passwordMismatch");
    if (!formData.street.trim()) e.street = i18n.t("register.errors.streetRequired");
    if (!formData.postcode.trim()) e.postcode = i18n.t("register.errors.postcodeRequired");
    if (!formData.city.trim()) e.city = i18n.t("register.errors.cityRequired");
    if (!formData.placeOfBirth.trim()) e.placeOfBirth = i18n.t("register.errors.placeOfBirthRequired");
    if (!formData.dateOfBirth.trim()) e.dateOfBirth = i18n.t("register.errors.dateOfBirthRequired");
    if (!formData.fiscalCode.trim()) e.fiscalCode = i18n.t("register.errors.fiscalCodeRequired");
    if (formData.isAcsiMember) {
      if (!formData.acsiNumber.trim()) e.acsiNumber = i18n.t("register.errors.acsiNumberRequired");
      if (!formData.acsiExpirationDate.trim()) e.acsiExpirationDate = i18n.t("register.errors.acsiDateRequired");
    }
    if (!formData.termsAccepted) e.termsAccepted = i18n.t("register.errors.termsRequired");
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit() {
    if (!validate()) return;
    setIsLoading(true);
    setFormError("");
    try {
      const payload: RegisterPayload = {
        email: formData.email,
        password: formData.password,
        password2: formData.confirmPassword,
        first_name: formData.name,
        last_name: formData.surname,
        phone: formData.phone,
        date_of_birth: formData.dateOfBirth,
        place_of_birth: formData.placeOfBirthId,
        ci: formData.fiscalCode,
        address: formData.street,
        city: formData.cityId,
        postal_code: formData.postcode,
        country: formData.countryId,
        acsi: formData.isAcsiMember,
        acsi_number: formData.acsiNumber ? Number(formData.acsiNumber) : undefined,
        acsi_expiration_date: formData.acsiExpirationDate || undefined,
        privacy_consent: formData.termsAccepted,
        marketing_consent: formData.marketingConsent,
      };

      await authService.register(payload);
      setSuccess(true);
      setTimeout(() => router.replace("/(auth)/login"), 6000);
    } catch (e) {
      if (e instanceof ApiError) {
        // Try to parse field-level errors from the response body
        try {
          const data = JSON.parse((e as any).message);
          const newErrors: Partial<Record<keyof FormData, string>> = {};
          const backendToFrontend: Record<string, keyof FormData> = {
            first_name: "name",
            last_name: "surname",
            address: "street",
            postal_code: "postcode",
            place_of_birth: "placeOfBirth",
            date_of_birth: "dateOfBirth",
            ci: "fiscalCode",
            acsi_number: "acsiNumber",
            acsi_expiration_date: "acsiExpirationDate",
            privacy_consent: "termsAccepted",
            marketing_consent: "marketingConsent",
          };
          for (const [key, messages] of Object.entries(data as Record<string, unknown>)) {
            const frontendKey = backendToFrontend[key] ?? key as keyof FormData;
            newErrors[frontendKey] = Array.isArray(messages) ? messages[0] : String(messages);
          }
          setErrors(newErrors);
        } catch {
          setFormError(i18n.t("auth.connectionError"));
        }
      } else {
        setFormError(i18n.t("auth.connectionError"));
      }
    } finally {
      setIsLoading(false);
    }
  }

  if (success) return <SuccessScreen />;

  return (
    <KeyboardAvoidingView
      style={authStyles.root}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={authStyles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Header ───────────────────────────────── */}
        <View style={styles.header}>
          <Image
            source={require("@/assets/images/logo-b.png")}
            style={authStyles.logo}
            resizeMode="contain"
          />
          <Text style={styles.title}>{i18n.t("register.title")}</Text>
          <Text style={styles.subtitle}>{i18n.t("register.subtitle")}</Text>
        </View>

        {/* ── Form ─────────────────────────────────── */}
        <View style={authStyles.form}>

          <SectionTitle label={i18n.t("register.sections.personal")} />
          <Field label={i18n.t("register.fields.name")} value={formData.name} onChangeText={v => update("name", v)} error={errors.name} required />
          <Field label={i18n.t("register.fields.surname")} value={formData.surname} onChangeText={v => update("surname", v)} error={errors.surname} required />
          <CitySearch
            label={i18n.t("register.fields.placeOfBirth")}
            value={formData.placeOfBirth}
            onSelect={(city: CityResult) => {
              update("placeOfBirth", city.name);
              update("placeOfBirthId", city.id);
            }}
            error={errors.placeOfBirth}
            required
          />
          <DatePicker
            label={i18n.t("register.fields.dateOfBirth")}
            value={formData.dateOfBirth}
            onChange={v => update("dateOfBirth", v)}
            error={errors.dateOfBirth}
            required
          />
          <Field label={i18n.t("register.fields.fiscalCode")} value={formData.fiscalCode} onChangeText={v => update("fiscalCode", v)} placeholder="es. RSSMRA85M01H501U" error={errors.fiscalCode} required />
          <Field label={i18n.t("register.fields.phone")} value={formData.phone} onChangeText={v => update("phone", v)} placeholder="+39 333 1234567" keyboardType="phone-pad" error={errors.phone} required />

          <SectionTitle label={i18n.t("register.sections.address")} />
          <Field label={i18n.t("register.fields.street")} value={formData.street} onChangeText={v => update("street", v)} placeholder="es. Via Roma 123" error={errors.street} required />
          <Field label={i18n.t("register.fields.postcode")} value={formData.postcode} onChangeText={v => update("postcode", v)} placeholder="00100" keyboardType="numeric" error={errors.postcode} required />
          <CitySearch
            label={i18n.t("register.fields.city")}
            value={formData.city}
            onSelect={(city: CityResult) => {
              update("city", city.name);
              update("cityId", city.id);
              update("countryId", city.country_id);
              update("country", city.country_name);
            }}
            error={errors.city}
            required
          />
          <Field label={i18n.t("register.fields.country")} value={formData.country} onChangeText={v => update("country", v)} placeholder={i18n.t("register.placeholders.autoFilled")} editable={false} />

          <SectionTitle label={i18n.t("register.sections.account")} />
          <Field label="Email" value={formData.email} onChangeText={v => update("email", v)} placeholder="email@example.com" keyboardType="email-address" error={errors.email} required />
          <Field label="Password" value={formData.password} onChangeText={v => update("password", v)} secureTextEntry error={errors.password} required />
          <Field label={i18n.t("register.fields.confirmPassword")} value={formData.confirmPassword} onChangeText={v => update("confirmPassword", v)} secureTextEntry error={errors.confirmPassword} required />

          <SectionTitle label={i18n.t("register.sections.acsi")} />
          <CheckboxField
            label={i18n.t("register.fields.isAcsiMember")}
            checked={formData.isAcsiMember}
            onToggle={() => {
              update("isAcsiMember", !formData.isAcsiMember);
              if (formData.isAcsiMember) {
                update("acsiNumber", "");
                update("acsiExpirationDate", "");
              }
            }}
          />
          {formData.isAcsiMember ? (
            <>
              <Field label={i18n.t("register.fields.acsiNumber")} value={formData.acsiNumber} onChangeText={v => update("acsiNumber", v)} placeholder="123456" keyboardType="numeric" error={errors.acsiNumber} required />
              <DatePicker
                label={i18n.t("register.fields.acsiExpirationDate")}
                value={formData.acsiExpirationDate}
                onChange={v => update("acsiExpirationDate", v)}
                error={errors.acsiExpirationDate}
                required
                maximumDate={new Date(new Date().getFullYear() + 2, 11, 31)}
              />
            </>
          ) : (
            <InfoAlert message={i18n.t("register.acsiInfo")} />
          )}

          <SectionTitle label={i18n.t("register.sections.terms")} />
          <CheckboxField label={i18n.t("register.fields.termsAccepted")} checked={formData.termsAccepted} onToggle={() => update("termsAccepted", !formData.termsAccepted)} error={errors.termsAccepted} />
          <CheckboxField label={i18n.t("register.fields.marketingConsent")} checked={formData.marketingConsent} onToggle={() => update("marketingConsent", !formData.marketingConsent)} />

          {!!formError && (
            <View style={authStyles.errorBox}>
              <Text style={authStyles.errorText}>{formError}</Text>
            </View>
          )}

          <TouchableOpacity
            style={[authStyles.button, isLoading && authStyles.buttonDisabled]}
            onPress={handleSubmit}
            disabled={isLoading}
            activeOpacity={0.8}
          >
            {isLoading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={authStyles.buttonText}>{i18n.t("register.submit")}</Text>
            )}
          </TouchableOpacity>

          <Text style={authStyles.linkText}>
            {i18n.t("register.alreadyHaveAccount")}{" "}
            <Text style={authStyles.linkHighlight} onPress={() => router.push("/(auth)/login")}>
              {i18n.t("auth.login")}
            </Text>
          </Text>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// Only register-specific styles — everything shared lives in auth.styles.ts
const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    paddingTop: SCREEN_HEIGHT * 0.07,
    paddingBottom: SCREEN_HEIGHT * 0.03,
    paddingHorizontal: 24,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: BRAND_ORANGE,
    textAlign: "center",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: BRAND_ORANGE,
    textAlign: "center",
    lineHeight: 20,
  },

  // ── Section ───────────────────────────────────
  sectionWrapper: {
    marginTop: 8,
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: BRAND_DARK,
    marginBottom: 8,
  },

  separator: {
    height: 1,
    backgroundColor: `${BRAND_GOLD}4D`,
  },

  // ── Checkbox ──────────────────────────────────
  checkboxWrapper: {
    marginBottom: 16,
  },

  checkboxRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },

  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: `${BRAND_GOLD}99`,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },

  checkboxChecked: {
    backgroundColor: BRAND_ORANGE,
    borderColor: BRAND_ORANGE,
  },

  checkboxLabel: {
    flex: 1,
    fontSize: 14,
    color: BRAND_DARK,
    lineHeight: 20,
  },

  // ── Info alert ────────────────────────────────
  alertBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    padding: 12,
    marginBottom: 16,
  },

  alertText: {
    flex: 1,
    fontSize: 13,
    color: "#6b7280",
    lineHeight: 18,
  },

  // ── Success ────────────────────────────────────
  successContainer: {
    flex: 1,
    backgroundColor: "#f5f0e8",
    justifyContent: "center",
    padding: 24,
  },

  successCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 32,
    alignItems: "center",
    elevation: 3,
  },

  successTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: BRAND_DARK,
    marginTop: 16,
    marginBottom: 8,
    textAlign: "center",
  },

  successText: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 8,
  },

  successSubtext: {
    fontSize: 13,
    color: "#9ca3af",
    textAlign: "center",
  },
});