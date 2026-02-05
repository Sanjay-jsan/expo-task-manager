import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

export default function TaskDetails() {
  const { task } = useLocalSearchParams<{ task: string }>();

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18 }}>Task Details</Text>
      <Text>{task}</Text>
    </View>
  );
}
