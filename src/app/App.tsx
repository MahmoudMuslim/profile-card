import { ProfileProvider } from "../features/profile/state/ProfileContext";
import ProfileScreen from "../features/profile/screens/ProfileScreen";

function App() {
  return (
    <ProfileProvider>
      <ProfileScreen />
    </ProfileProvider>
  );
}

export default App;
