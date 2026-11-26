import React, { useEffect, useState } from "react";

import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { getTasks } from "../services/taskService";
import { Task } from "../types";

interface DashboardScreenProps {
  goBack: () => void;
  goToTasks: () => void;
}

export default function DashboardScreen({
  goBack,
  goToTasks,
}: DashboardScreenProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    try {
      const taskList = await getTasks();

      setTasks(taskList);
    } catch (error: any) {
      Alert.alert(
        "Unable to load dashboard",
        error.message
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />

        <Text style={styles.loadingText}>
          Loading dashboard...
        </Text>
      </View>
    );
  }

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "COMPLETED"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "IN_PROGRESS"
  ).length;

  const notStartedTasks = tasks.filter(
    (task) => task.status === "NOT_STARTED"
  ).length;

  const overallProgress =
    totalTasks === 0
      ? 0
      : Math.round(
          tasks.reduce(
            (total, task) =>
              total + task.progressPercentage,
            0
          ) / totalTasks
        );

  return (
    <ScrollView
      contentContainerStyle={styles.container}
    >
      <Text style={styles.title}>
        Progress Dashboard
      </Text>

      <Text style={styles.subtitle}>
        Your current task progress
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>
          Total Tasks
        </Text>

        <Text style={styles.cardValue}>
          {totalTasks}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>
          Completed
        </Text>

        <Text
          style={[
            styles.cardValue,
            styles.completedValue,
          ]}
        >
          {completedTasks}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>
          In Progress
        </Text>

        <Text
          style={[
            styles.cardValue,
            styles.inProgressValue,
          ]}
        >
          {inProgressTasks}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>
          Not Started
        </Text>

        <Text
          style={[
            styles.cardValue,
            styles.notStartedValue,
          ]}
        >
          {notStartedTasks}
        </Text>
      </View>

      <View style={styles.progressCard}>
        <Text style={styles.progressTitle}>
          Overall Progress
        </Text>

        <Text style={styles.progressValue}>
          {overallProgress}%
        </Text>

        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressBar,
              {
                width: `${overallProgress}%`,
              },
            ]}
          />
        </View>
      </View>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={goToTasks}
      >
        <Text style={styles.primaryButtonText}>
          View My Tasks
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={goBack}
      >
        <Text style={styles.backButtonText}>
          Back to Home
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: "#f7f7f7",
  },

  loadingContainer: {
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
  },

  subtitle: {
    color: "#6b7280",
    marginTop: 5,
    marginBottom: 25,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardLabel: {
    fontSize: 17,
    fontWeight: "600",
  },

  cardValue: {
    fontSize: 28,
    fontWeight: "bold",
  },

  completedValue: {
    color: "#16a34a",
  },

  inProgressValue: {
    color: "#2563eb",
  },

  notStartedValue: {
    color: "#6b7280",
  },

  progressCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    marginTop: 5,
    marginBottom: 25,
  },

  progressTitle: {
    fontSize: 18,
    fontWeight: "600",
  },

  progressValue: {
    fontSize: 34,
    fontWeight: "bold",
    marginVertical: 12,
    color: "#2563eb",
  },

  progressTrack: {
    height: 12,
    backgroundColor: "#e5e7eb",
    borderRadius: 6,
    overflow: "hidden",
  },

  progressBar: {
    height: 12,
    backgroundColor: "#22c55e",
  },

  primaryButton: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 8,
    marginBottom: 12,
  },

  primaryButtonText: {
    color: "#ffffff",
    fontWeight: "bold",
    textAlign: "center",
  },

  backButton: {
    padding: 12,
  },

  backButtonText: {
    color: "#2563eb",
    textAlign: "center",
  },
});