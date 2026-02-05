import { useRouter } from 'expo-router';
import { Button, Text, View } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function Settings() {
  const router = useRouter();
  const { logout } = useAuth();

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18 }}>Settings Screen ⚙️</Text>

      <Button
        title="Logout"
        onPress={() => {
          logout();               // ✅ clear auth
          router.replace('/login'); // ✅ redirect
        }}
      />
    </View>
  );
}
