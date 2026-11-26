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

import { createTask } from "../services/taskService";

interface AddTaskScreenProps {
  goBack: () => void;
  taskCreated: () => void;
}

export default function AddTaskScreen({
  goBack,
  taskCreated,
}: AddTaskScreenProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("NOT_STARTED");
  const [priority, setPriority] = useState("MEDIUM");
  const [progress, setProgress] = useState("0");
  const [saving, setSaving] = useState(false);

  const handleCreateTask = async () => {
    if (!title.trim()) {
      Alert.alert(
        "Validation",
        "Please enter a task title."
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

      await createTask({
        title: title.trim(),
        description: description.trim(),
        status,
        priority,
        progressPercentage: progressNumber,
      });

      Alert.alert(
        "Success",
        "Task created successfully.",
        [
          {
            text: "OK",
            onPress: taskCreated,
          },
        ]
      );
    } catch (error: any) {
      Alert.alert(
        "Unable to create task",
        error.message
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>
        Add Task
      </Text>

      <Text style={styles.label}>
        Title
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Example: Learn React Native"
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
        placeholder="Enter task details"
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
              styles.optionButton,
              status === value &&
                styles.selectedOption,
            ]}
            onPress={() => setStatus(value)}
          >
            <Text
              style={
                status === value
                  ? styles.selectedOptionText
                  : styles.optionText
              }
            >
              {value.replace("_", " ")}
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
                styles.optionButton,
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
                    ? styles.selectedOptionText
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
        placeholder="0"
      />

      <View style={styles.buttonSpacing}>
        <Button
          title={
            saving
              ? "Saving..."
              : "Create Task"
          }
          disabled={saving}
          onPress={handleCreateTask}
        />
      </View>

      <Button
        title="Cancel"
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

  title: {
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
    marginBottom: 20,
    gap: 8,
  },

  optionButton: {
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

  selectedOptionText: {
    color: "#ffffff",
    fontWeight: "bold",
  },

  buttonSpacing: {
    marginBottom: 12,
  },
});