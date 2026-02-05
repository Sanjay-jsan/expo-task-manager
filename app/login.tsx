import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { useAuth } from './context/AuthContext';

export default function Login() {
  const [username, setUsername] = useState('');
  const router = useRouter();
  const { login } = useAuth();

  const handleLogin = () => {
    if (username.length > 0) {
      login(); // ✅ set auth state
      router.replace('/(tabs)/home'); // ✅ go to tabs
    } else {
      alert('Enter username');
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18 }}>Login</Text>

      <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        style={{ borderWidth: 1, padding: 10, marginVertical: 10 }}
      />

      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}
