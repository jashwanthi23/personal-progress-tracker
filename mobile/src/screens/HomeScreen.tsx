import React from "react";

import {
  Alert,
  Button,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { logoutUser } from "../services/authService";

interface HomeScreenProps {
  logoutSuccessful: () => void;
  goToTasks: () => void;
  goToDashboard: () => void;
}

export default function HomeScreen({
  logoutSuccessful,
  goToTasks,
  goToDashboard,
}: HomeScreenProps) {
  const handleLogout = async () => {
    try {
      await logoutUser();

      logoutSuccessful();
    } catch (error: any) {
      Alert.alert(
        "Logout Failed",
        error.message
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Personal Progress Tracker
      </Text>

      <Text style={styles.subtitle}>
        Track your goals and monitor your progress.
      </Text>

      <View style={styles.welcomeCard}>
        <Text style={styles.welcomeTitle}>
          Welcome!
        </Text>

        <Text style={styles.welcomeText}>
          You are successfully logged in.
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="View Dashboard"
          onPress={goToDashboard}
        />

        <View style={styles.spacing} />

        <Button
          title="View My Tasks"
          onPress={goToTasks}
        />

        <View style={styles.spacing} />

        <Button
          title="Logout"
          onPress={handleLogout}
          color="#dc2626"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#f7f7f7",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    color: "#111827",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#6b7280",
    marginBottom: 30,
  },

  welcomeCard: {
    backgroundColor: "#ffffff",
    padding: 24,
    borderRadius: 12,
    marginBottom: 30,
  },

  welcomeTitle: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },

  welcomeText: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
  },

  buttonContainer: {
    width: "100%",
  },

  spacing: {
    height: 15,
  },
});