import { Button, StyleSheet, Text, View } from "react-native";
import { useProfile } from "../hooks/useProfile";
import ProfileCard from "../components/ProfileCard";

function ProfileScreen() {
  const { profile, updateProfile } = useProfile();

  return (
    <View style={styles.container}>
      <ProfileCard profile={profile} />
      <Button
        title="Update Role"
        onPress={() => updateProfile({ role: "Senior Web Developer" })}
      />
      <Text style={styles.hint}>Tap "Update Role" to change state.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  hint: {
    marginTop: 16,
    fontSize: 12,
    color: "#64748b",
    textAlign: "center",
  },
});

export default ProfileScreen;
