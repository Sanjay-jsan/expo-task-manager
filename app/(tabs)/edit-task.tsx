import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, TextInput, View, Text } from 'react-native';
import { useTasks } from '../context/TaskContext';

export default function EditTask() {
  const { task } = useLocalSearchParams<{ task: string }>();
  const [text, setText] = useState(task || '');
  const { editTask } = useTasks();
  const router = useRouter();

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18 }}>Edit Task</Text>

      <TextInput
        value={text}
        onChangeText={setText}
        style={{ borderWidth: 1, padding: 10, marginVertical: 10 }}
      />

      <Button
        title="Save Changes"
        onPress={() => {
          editTask(task!, text);
          router.back();
        }}
      />
    </View>
  );
}
