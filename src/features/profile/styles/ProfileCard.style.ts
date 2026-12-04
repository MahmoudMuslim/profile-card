import { StyleSheet } from "react-native";

export const profileCardStyles = StyleSheet.create({
  card: {
    width: 240,
    padding: 24,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    alignItems: "center",
  },
  avatar: {
    width: 64,
    height: 64,
    marginBottom: 12,
    borderRadius: 32,
    backgroundColor: "#2563eb",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
  },
  name: {
    fontSize: 20,
  },
  role: {
    marginTop: 4,
    fontSize: 14,
    color: "#64748b",
  },
});
