import { useRouter } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function Profile() {
  const router = useRouter();

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18 }}>Profile Screen 👤</Text>

      <Button title="Back to Home" onPress={() => router.back()} />
    </View>
  );
}
