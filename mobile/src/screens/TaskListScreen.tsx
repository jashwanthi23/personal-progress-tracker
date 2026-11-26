import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { getTasks } from "../services/taskService";
import { Task } from "../types";

interface TaskListScreenProps {
  goBack: () => void;
  goToAddTask: () => void;
  openTask: (task: Task) => void;
}

export default function TaskListScreen({
  goBack,
  goToAddTask,
  openTask,
}: TaskListScreenProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadTasks = async () => {
    try {
      const taskList = await getTasks();

      setTasks(taskList);
    } catch (error: any) {
      Alert.alert(
        "Unable to load tasks",
        error.message
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);

    await loadTasks();
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" />

        <Text style={styles.loadingText}>
          Loading tasks...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        My Tasks
      </Text>

      <TouchableOpacity
        style={styles.addButton}
        onPress={goToAddTask}
      >
        <Text style={styles.addButtonText}>
          + Add Task
        </Text>
      </TouchableOpacity>

      {tasks.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>
            No tasks yet
          </Text>

          <Text style={styles.emptyText}>
            Create your first task to start tracking your progress.
          </Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) =>
            item.id.toString()
          }
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
            />
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.taskCard}
              onPress={() =>
                openTask(item)
              }
            >
              <Text style={styles.taskTitle}>
                {item.title}
              </Text>

              {item.description ? (
                <Text
                  style={styles.description}
                >
                  {item.description}
                </Text>
              ) : null}

              <View style={styles.row}>
                <Text style={styles.label}>
                  Status:
                </Text>

                <Text>
                  {item.status.replace(
                    /_/g,
                    " "
                  )}
                </Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.label}>
                  Priority:
                </Text>

                <Text>
                  {item.priority}
                </Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.label}>
                  Progress:
                </Text>

                <Text>
                  {item.progressPercentage}%
                </Text>
              </View>

              {item.targetDate ? (
                <View style={styles.row}>
                  <Text style={styles.label}>
                    Target:
                  </Text>

                  <Text>
                    {new Date(
                      item.targetDate
                    ).toLocaleDateString()}
                  </Text>
                </View>
              ) : null}

              <View
                style={
                  styles.progressContainer
                }
              >
                <View
                  style={[
                    styles.progressBar,
                    {
                      width:
                        `${item.progressPercentage}%`,
                    },
                  ]}
                />
              </View>

              <Text
                style={styles.viewDetailsText}
              >
                Tap to view or edit
              </Text>
            </TouchableOpacity>
          )}
        />
      )}

      <TouchableOpacity
        style={styles.backButton}
        onPress={goBack}
      >
        <Text style={styles.backButtonText}>
          Back
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: "#f7f7f7",
  },

  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    marginTop: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  addButton: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 8,
    marginBottom: 20,
  },

  addButtonText: {
    color: "#ffffff",
    fontWeight: "bold",
    textAlign: "center",
  },

  taskCard: {
    backgroundColor: "#ffffff",
    padding: 18,
    marginBottom: 15,
    borderRadius: 10,
  },

  taskTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },

  description: {
    color: "#555555",
    marginBottom: 12,
  },

  row: {
    flexDirection: "row",
    marginBottom: 6,
  },

  label: {
    fontWeight: "bold",
    marginRight: 5,
  },

  progressContainer: {
    height: 8,
    backgroundColor: "#e5e7eb",
    borderRadius: 4,
    marginTop: 10,
    overflow: "hidden",
  },

  progressBar: {
    height: 8,
    backgroundColor: "#22c55e",
  },

  viewDetailsText: {
    color: "#2563eb",
    marginTop: 12,
    fontSize: 13,
    fontWeight: "600",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  emptyText: {
    color: "#666666",
    textAlign: "center",
  },

  backButton: {
    padding: 12,
  },

  backButtonText: {
    textAlign: "center",
    color: "#2563eb",
  },
});