import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { useTasks } from '../context/TaskContext';

export default function AddTask() {
  const [task, setTask] = useState('');
  const router = useRouter();
  const { addTask } = useTasks();

  const handleAddTask = () => {
    if (task.length > 0) {
      addTask(task);
      router.back();
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Add New Task</Text>

      <TextInput
        placeholder="Task name"
        value={task}
        onChangeText={setTask}
        style={{ borderWidth: 1, padding: 10, marginVertical: 10 }}
      />

      <Button title="Save Task" onPress={handleAddTask} />
    </View>
  );
}
