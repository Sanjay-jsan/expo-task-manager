import { Stack } from 'expo-router';
import { AuthProvider } from './context/AuthContext';
import { TaskProvider } from './context/TaskContext';

export default function RootLayout() {
  return (
    <AuthProvider>
      <TaskProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </TaskProvider>
    </AuthProvider>
  );
}
