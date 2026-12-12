import api from "./axios";

// Check if the user is authenticated
export async function authenticated() {
  try {
    // Send a request to the backend to verify authentication
    const response = await api.get("/auth");

    // Return the authentication status from the server
    return response.data.authenticated;
  } catch (error) {
    // Return false if authentication fails
    return false;
  }
}
