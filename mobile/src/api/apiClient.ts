import { auth } from "../config/firebase";

const API_BASE_URL = "http://192.168.29.220:3000";

const getAuthToken = async () => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("User is not authenticated");
  }

  return user.getIdToken();
};

const apiRequest = async (
  endpoint: string,
  options: RequestInit = {}
) => {
  const token = await getAuthToken();

  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...options.headers,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || `HTTP error ${response.status}`
    );
  }

  return data;
};

export default apiRequest;