import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';

type TaskContextType = {
  tasks: string[];
  addTask: (task: string) => void;
  deleteTask: (task: string) => void;
  editTask: (oldTask: string, newTask: string) => void;
};


const TaskContext = createContext<TaskContextType | null>(null);

const STORAGE_KEY = 'TASKS';

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<string[]>([]);

  // 🔹 Load tasks when app starts
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const storedTasks = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      }
    } catch (error) {
      console.log('Failed to load tasks', error);
    }
  };

  const saveTasks = async (newTasks: string[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks));
    } catch (error) {
      console.log('Failed to save tasks', error);
    }
  };

  const addTask = (task: string) => {
    const newTasks = [...tasks, task];
    setTasks(newTasks);
    saveTasks(newTasks);
  };

  const deleteTask = (task: string) => {
    const newTasks = tasks.filter((t) => t !== task);
    setTasks(newTasks);
    saveTasks(newTasks);
  };
  const editTask = (oldTask: string, newTask: string) => {
  const updatedTasks = tasks.map(t =>
    t === oldTask ? newTask : t
  );
  setTasks(updatedTasks);
  saveTasks(updatedTasks);
};


  return (
    <TaskContext.Provider
  value={{
    tasks,
    addTask,
    deleteTask,
    editTask,
  }}
>

      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used inside TaskProvider');
  }
  return context;
}
