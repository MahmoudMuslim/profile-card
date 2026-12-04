import { Text, View } from "react-native";
import { profileCardStyles } from "../styles/ProfileCard.style";
import type { Profile } from "../../../core/types/profile.types";

interface ProfileCardProps {
  profile: Profile;
}

function ProfileCard({ profile }: ProfileCardProps) {
  const { name, role } = profile;
  return (
    <View style={profileCardStyles.card}>
      <View style={profileCardStyles.avatar}>
        <Text style={profileCardStyles.avatarText}>{name.charAt(0)}</Text>
      </View>
      <Text style={profileCardStyles.name}>{name}</Text>
      <Text style={profileCardStyles.role}>{role}</Text>
    </View>
  );
}

export default ProfileCard;
