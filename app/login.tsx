import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "../src/context/AuthContext";
import { useLanguage } from "../src/context/LanguageContext";
import { useTheme } from "../src/context/ThemeContext";

export default function LoginScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<"signIn" | "signUp">("signIn");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const { signIn, signUp, signInWithGoogle } = useAuth();
  const { colors } = useTheme();
  const { t } = useLanguage();

  const isSignIn = mode === "signIn";

  const handleSubmit = async () => {
    if (!email.trim() || !password) {
      Alert.alert(t.common.error, t.auth.fillFields);
      return;
    }

    setLoading(true);
    const { error } = isSignIn
      ? await signIn(email.trim(), password)
      : await signUp(email.trim(), password);
    setLoading(false);

    if (error) {
      Alert.alert(t.common.error, error.message);
      return;
    }

    if (isSignIn) {
      router.replace("/(tabs)");
    } else {
      Alert.alert(t.common.success, t.auth.confirmEmail);
      setMode("signIn");
    }
  };

  // const handleGoogle = async () => {
  //   setGoogleLoading(true);
  //   const { error } = await signInWithGoogle();
  //   setGoogleLoading(false);
  //   if (error) {
  //     Alert.alert(t.common.error, error.message || "Error al iniciar con Google");
  //     return;
  //   }
  //   router.replace("/(tabs)");
  // };

    const handleGoogle = async () => {
    setGoogleLoading(true);
    const { error, cancelled } = await signInWithGoogle();
    setGoogleLoading(false);
    if (cancelled) return;
    if (error) {
      Alert.alert(t.common.error, error.message || "Error al iniciar con Google");
      return;
    }
    router.replace("/(tabs)");
  };
  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={[styles.card, { backgroundColor: colors.surface ?? colors.background }]}>
          <Text style={[styles.title, { color: colors.text }]}>RichLife</Text>
          <Text style={[styles.subtitle, { color: colors.textLight }]}>
            {isSignIn ? t.auth.signInTitle : t.auth.signUpTitle}
          </Text>

          <TouchableOpacity
            style={[styles.googleButton, { borderColor: colors.icon + "40" }]}
            onPress={handleGoogle}
            disabled={googleLoading || loading}
          >
            {googleLoading ? (
              <ActivityIndicator color={colors.text} />
            ) : (
              <>
                <Ionicons name="logo-google" size={20} color={colors.text} />
                <Text style={[styles.googleText, { color: colors.text }]}>Continuar con Google</Text>
              </>
            )}
          </TouchableOpacity>

          <View style={styles.dividerRow}>
            <View style={[styles.divider, { backgroundColor: colors.icon + "25" }]} />
            <Text style={[styles.dividerText, { color: colors.textLight }]}>o con correo</Text>
            <View style={[styles.divider, { backgroundColor: colors.icon + "25" }]} />
          </View>

          <TextInput
            style={[styles.input, { color: colors.text, borderColor: colors.icon + "35" }]}
            placeholder={t.auth.email}
            placeholderTextColor={colors.textLight}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
          />

          <TextInput
            style={[styles.input, { color: colors.text, borderColor: colors.icon + "35" }]}
            placeholder={t.auth.password}
            placeholderTextColor={colors.textLight}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoComplete={isSignIn ? "current-password" : "new-password"}
          />

          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.primary }]}
            onPress={handleSubmit}
            disabled={loading || googleLoading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={styles.buttonText}>
                {isSignIn ? t.auth.signInButton : t.auth.signUpButton}
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setMode(isSignIn ? "signUp" : "signIn")}>
            <Text style={[styles.switchText, { color: colors.primary }]}>
              {isSignIn ? t.auth.noAccount : t.auth.haveAccount}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  container: { flexGrow: 1, justifyContent: "center", padding: 20 },
  card: {
    borderRadius: 20,
    padding: 24,
    elevation: 4,
  },
  title: { textAlign: "center", fontSize: 30, fontWeight: "700", marginBottom: 6 },
  subtitle: { textAlign: "center", fontSize: 15, marginBottom: 20 },
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 14,
  },
  googleText: { fontSize: 15, fontWeight: "600" },
  dividerRow: { flexDirection: "row", alignItems: "center", marginVertical: 18, gap: 10 },
  divider: { flex: 1, height: 1 },
  dividerText: { fontSize: 12 },
  input: { borderWidth: 1, borderRadius: 12, padding: 14, fontSize: 16, marginBottom: 14 },
  button: { borderRadius: 12, padding: 16, alignItems: "center", marginTop: 4 },
  buttonText: { color: "white", fontSize: 16, fontWeight: "600" },
  switchText: { textAlign: "center", marginTop: 16, fontSize: 14, fontWeight: "500" },
});
