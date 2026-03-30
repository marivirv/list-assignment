import React, { useState } from 'react';
import { SafeAreaView, View, FlatList, StyleSheet } from 'react-native';
import { CheckBox, Input, Button, Text } from '@rneui/themed';

export default function App() {
  const [tasks, setTasks] = useState([
    { key: '1', description: 'Finish homework', completed: false },
    { key: '2', description: 'Go to the gym', completed: true },
    { key: '3', description: 'Buy groceries', completed: false },
  ]);

  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    if (newTask.trim() === '') return;

    const taskToAdd = {
      key: Date.now().toString(),
      description: newTask,
      completed: false,
    };

    setTasks([...tasks, taskToAdd]);
    setNewTask('');
  };

  const toggleTask = (taskKey) => {
    const updatedTasks = tasks.map((task) =>
      task.key === taskKey
        ? { ...task, completed: !task.completed }
        : task
    );

    setTasks(updatedTasks);
  };

  const deleteTask = (taskKey) => {
    const updatedTasks = tasks.filter((task) => task.key !== taskKey);
    setTasks(updatedTasks);
  };

  const renderItem = ({ item }) => {
    return (
      <View style={styles.taskRow}>
        <CheckBox
          checked={item.completed}
          onPress={() => toggleTask(item.key)}
          checkedColor="#b08968"
          uncheckedColor="#cfcfcf"
          containerStyle={styles.checkboxContainer}
        />

        <Text
          style={[
            styles.taskText,
            item.completed && styles.completedTaskText,
          ]}
        >
          {item.description}
        </Text>

        <Button
          title="Delete"
          onPress={() => deleteTask(item.key)}
          buttonStyle={styles.deleteButton}
          titleStyle={styles.deleteButtonText}
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text h3 style={styles.title}>TODO App</Text>
        <Text style={styles.subtitle}>
          Stay organized and keep track of your day
        </Text>

        <Input
          placeholder="Enter a new task"
          value={newTask}
          onChangeText={setNewTask}
          onSubmitEditing={addTask}
          inputContainerStyle={styles.inputBox}
          containerStyle={styles.inputContainer}
        />

        <Button
          title="Add"
          onPress={addTask}
          buttonStyle={styles.addButton}
        />

        <FlatList
          data={tasks}
          renderItem={renderItem}
          keyExtractor={(item) => item.key}
          contentContainerStyle={styles.listContainer}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e9e3dd',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 550,
    backgroundColor: '#f5f0eb',
    padding: 20,
    borderRadius: 16,
  },
  title: {
    textAlign: 'left',
    color: '#6b4f4f',
    marginBottom: 5,
  },
  subtitle: {
    color: '#8c7b75',
    marginBottom: 15,
  },
  inputContainer: {
    paddingHorizontal: 0,
  },
  inputBox: {
    borderBottomWidth: 0,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 45,
  },
  addButton: {
    backgroundColor: '#b08968',
    borderRadius: 12,
    paddingVertical: 12,
    marginBottom: 10,
  },
  listContainer: {
    marginTop: 10,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    marginTop: 10,
  },
  checkboxContainer: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    padding: 0,
    margin: 0,
    marginRight: 10,
  },
  taskText: {
    flex: 1,
    fontSize: 16,
    color: '#3e3e3e',
  },
  completedTaskText: {
    textDecorationLine: 'line-through',
    color: '#a8a8a8',
  },
  deleteButton: {
    backgroundColor: '#c97b63',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  deleteButtonText: {
    fontSize: 13,
  },
});
