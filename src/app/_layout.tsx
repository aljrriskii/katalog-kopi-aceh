import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { Stack } from "expo-router";
import { AuthProvider, useAuth } from "../../lib/auth";

function Gate() {
  const { user, loading, error, loginGoogle, logout } = useAuth();

  if (loading) {
    return (
      <View style={s.center}>
        <ActivityIndicator size="large" color="#4a2c17" />
      </View>
    );
  }

  if (!user) {
    return (
      <View style={s.center}>
        <Text style={s.brand}>☕ Katalog Kopi Aceh</Text>
        <Text style={s.subtitle}>Masuk untuk melanjutkan.</Text>
        {error !== "" && <Text style={s.error}>{error}</Text>}
        <Pressable style={s.googleBtn} onPress={loginGoogle}>
          <Text style={s.googleText}>
            <Text style={s.gIcon}>G</Text>  Masuk dengan Google
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={s.wrapper}>
      <View style={s.topBar}>
        <Text style={s.email}>{user.email}</Text>
        <Pressable style={s.logoutBtn} onPress={logout}>
          <Text style={s.logoutText}>Keluar</Text>
        </Pressable>
      </View>
      <Stack screenOptions={{ title: "index" }} />
    </View>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <Gate />
    </AuthProvider>
  );
}

const s = StyleSheet.create({
  wrapper: { flex: 1 },
  topBar: {
    backgroundColor: "#4a2c17",
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  email: { color: "#fff", fontSize: 12 },
  logoutBtn: {
    backgroundColor: "#b3261e",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 6,
  },
  logoutText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  center: {
    flex: 1,
    backgroundColor: "#f6f1ea",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  brand: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#4a2c17",
    marginBottom: 4,
  },
  subtitle: { color: "#6b5646", marginBottom: 16 },
  error: { color: "#b3261e", fontSize: 12, marginBottom: 12, textAlign: "center" },
  googleBtn: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#c9b9a6",
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  googleText: { color: "#4a2c17", fontSize: 14, fontWeight: "600" },
  gIcon: { color: "#4285f4", fontWeight: "bold" },
});