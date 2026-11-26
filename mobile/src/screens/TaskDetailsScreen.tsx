import React, { useState } from "react";
import {
  Alert,
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import {
  deleteTask,
  updateTask,
} from "../services/taskService";

import { Task } from "../types";

interface TaskDetailsScreenProps {
  task: Task;
  goBack: () => void;
  taskUpdated: () => void;
  taskDeleted: () => void;
}

export default function TaskDetailsScreen({
  task,
  goBack,
  taskUpdated,
  taskDeleted,
}: TaskDetailsScreenProps) {
  const [title, setTitle] = useState(task.title);

  const [description, setDescription] =
    useState(task.description ?? "");

  const [status, setStatus] =
    useState(task.status);

  const [priority, setPriority] =
    useState(task.priority);

  const [progress, setProgress] =
    useState(
      task.progressPercentage.toString()
    );

  const [saving, setSaving] =
    useState(false);

  const handleUpdate = async () => {
    if (!title.trim()) {
      Alert.alert(
        "Validation",
        "Task title is required."
      );

      return;
    }

    const progressNumber = Number(progress);

    if (
      Number.isNaN(progressNumber) ||
      progressNumber < 0 ||
      progressNumber > 100
    ) {
      Alert.alert(
        "Validation",
        "Progress must be between 0 and 100."
      );

      return;
    }

    try {
      setSaving(true);

      await updateTask(task.id, {
        title: title.trim(),
        description: description.trim(),
        status,
        priority,
        progressPercentage: progressNumber,
      });

      Alert.alert(
        "Success",
        "Task updated successfully.",
        [
          {
            text: "OK",
            onPress: taskUpdated,
          },
        ]
      );
    } catch (error: any) {
      Alert.alert(
        "Unable to update task",
        error.message
      );
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = () => {
    Alert.alert(
      "Delete Task",
      "Are you sure you want to delete this task?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: handleDelete,
        },
      ]
    );
  };

  const handleDelete = async () => {
    try {
      await deleteTask(task.id);

      Alert.alert(
        "Deleted",
        "Task deleted successfully.",
        [
          {
            text: "OK",
            onPress: taskDeleted,
          },
        ]
      );
    } catch (error: any) {
      Alert.alert(
        "Unable to delete task",
        error.message
      );
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
    >
      <Text style={styles.heading}>
        Task Details
      </Text>

      <Text style={styles.label}>
        Title
      </Text>

      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>
        Description
      </Text>

      <TextInput
        style={[
          styles.input,
          styles.descriptionInput,
        ]}
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>
        Status
      </Text>

      <View style={styles.options}>
        {[
          "NOT_STARTED",
          "IN_PROGRESS",
          "COMPLETED",
        ].map((value) => (
          <TouchableOpacity
            key={value}
            style={[
              styles.option,
              status === value &&
                styles.selectedOption,
            ]}
            onPress={() => setStatus(value)}
          >
            <Text
              style={
                status === value
                  ? styles.selectedText
                  : styles.optionText
              }
            >
              {value.replace(/_/g, " ")}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>
        Priority
      </Text>

      <View style={styles.options}>
        {["LOW", "MEDIUM", "HIGH"].map(
          (value) => (
            <TouchableOpacity
              key={value}
              style={[
                styles.option,
                priority === value &&
                  styles.selectedOption,
              ]}
              onPress={() =>
                setPriority(value)
              }
            >
              <Text
                style={
                  priority === value
                    ? styles.selectedText
                    : styles.optionText
                }
              >
                {value}
              </Text>
            </TouchableOpacity>
          )
        )}
      </View>

      <Text style={styles.label}>
        Progress %
      </Text>

      <TextInput
        style={styles.input}
        value={progress}
        onChangeText={setProgress}
        keyboardType="numeric"
      />

      <Button
        title={
          saving
            ? "Saving..."
            : "Update Task"
        }
        disabled={saving}
        onPress={handleUpdate}
      />

      <View style={styles.spacing} />

      <Button
        title="Delete Task"
        onPress={confirmDelete}
        color="#dc2626"
      />

      <View style={styles.spacing} />

      <Button
        title="Back"
        onPress={goBack}
        color="#666666"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 60,
    backgroundColor: "#f7f7f7",
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },

  input: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },

  descriptionInput: {
    minHeight: 100,
    textAlignVertical: "top",
  },

  options: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 20,
  },

  option: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: "#ffffff",
  },

  selectedOption: {
    backgroundColor: "#2563eb",
    borderColor: "#2563eb",
  },

  optionText: {
    color: "#333333",
  },

  selectedText: {
    color: "#ffffff",
    fontWeight: "bold",
  },

  spacing: {
    height: 15,
  },
});