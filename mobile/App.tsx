import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  View,
} from "react-native";
import {
  onAuthStateChanged,
  User,
} from "firebase/auth";

import { auth } from "./src/config/firebase";

import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import HomeScreen from "./src/screens/HomeScreen";
import DashboardScreen from "./src/screens/DashboardScreen";
import TaskListScreen from "./src/screens/TaskListScreen";
import AddTaskScreen from "./src/screens/AddTaskScreen";
import TaskDetailsScreen from "./src/screens/TaskDetailsScreen";

import { Task } from "./src/types";

type AppScreen =
  | "login"
  | "register"
  | "home"
  | "dashboard"
  | "tasks"
  | "addTask"
  | "taskDetails";

export default function App() {
  const [user, setUser] = useState<User | null>(null);

  const [screen, setScreen] =
    useState<AppScreen>("login");

  const [selectedTask, setSelectedTask] =
    useState<Task | null>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);

        if (currentUser) {
          setScreen("home");
        } else {
          setScreen("login");
          setSelectedTask(null);
        }

        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  // Firebase authentication state loading
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // User is not logged in
  if (!user) {
    if (screen === "register") {
      return (
        <RegisterScreen
          goToLogin={() =>
            setScreen("login")
          }
        />
      );
    }

    return (
      <LoginScreen
        loginSuccessful={() =>
          setScreen("home")
        }
        goToRegister={() =>
          setScreen("register")
        }
      />
    );
  }

  // Dashboard
  if (screen === "dashboard") {
    return (
      <DashboardScreen
        goBack={() =>
          setScreen("home")
        }
        goToTasks={() =>
          setScreen("tasks")
        }
      />
    );
  }

  // Add Task
  if (screen === "addTask") {
    return (
      <AddTaskScreen
        goBack={() =>
          setScreen("tasks")
        }
        taskCreated={() =>
          setScreen("tasks")
        }
      />
    );
  }

  // Task Details / Update / Delete
  if (
    screen === "taskDetails" &&
    selectedTask
  ) {
    return (
      <TaskDetailsScreen
        task={selectedTask}
        goBack={() => {
          setSelectedTask(null);
          setScreen("tasks");
        }}
        taskUpdated={() => {
          setSelectedTask(null);
          setScreen("tasks");
        }}
        taskDeleted={() => {
          setSelectedTask(null);
          setScreen("tasks");
        }}
      />
    );
  }

  // Task List
  if (screen === "tasks") {
    return (
      <TaskListScreen
        goBack={() =>
          setScreen("home")
        }
        goToAddTask={() =>
          setScreen("addTask")
        }
        openTask={(task) => {
          setSelectedTask(task);
          setScreen("taskDetails");
        }}
      />
    );
  }

  // Home
  return (
    <HomeScreen
      goToDashboard={() =>
        setScreen("dashboard")
      }
      goToTasks={() =>
        setScreen("tasks")
      }
      logoutSuccessful={() => {
        setSelectedTask(null);
        setScreen("login");
      }}
    />
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});