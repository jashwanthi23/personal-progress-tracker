import apiRequest from "../api/apiClient";
import { Task } from "../types";

export interface CreateTaskRequest {
  title: string;
  description?: string;
  status?: string;
  priority?: string;
  progressPercentage?: number;
  targetDate?: string;
}

export const getTasks = async (): Promise<Task[]> => {
  const response = await apiRequest("/api/tasks");

  return response.tasks;
};

export const createTask = async (
  task: CreateTaskRequest
): Promise<Task> => {
  const response = await apiRequest("/api/tasks", {
    method: "POST",
    body: JSON.stringify(task),
  });

  return response.task;
};

export const updateTask = async (
  taskId: number,
  task: Partial<CreateTaskRequest>
): Promise<Task> => {
  const response = await apiRequest(
    `/api/tasks/${taskId}`,
    {
      method: "PUT",
      body: JSON.stringify(task),
    }
  );

  return response.task;
};

export const deleteTask = async (
  taskId: number
): Promise<void> => {
  await apiRequest(`/api/tasks/${taskId}`, {
    method: "DELETE",
  });
};
export const getTask = async (
  taskId: number
): Promise<Task> => {
  const response = await apiRequest(
    `/api/tasks/${taskId}`
  );

  return response.task;
};