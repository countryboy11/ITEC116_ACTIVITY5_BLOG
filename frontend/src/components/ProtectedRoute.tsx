import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import React from 'react'; // 👈 Import React for type definitions

// Define the type for the component's props
interface ProtectedRouteProps {
  // Use React.ReactNode for maximum flexibility (can be JSX, null, string, etc.)
  children: React.ReactNode; 
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  // 🚨 FIX: Assume useAuth() returns an object with a 'user' field that might be null
  // The 'user' object is destructured. TypeScript expects a definition for what 'user' is.
  // We rely on the correct typing within the useAuth hook itself.
  const { user } = useAuth(); 

  // Check if the user is authenticated (user object exists)
  if (!user) {
    // Redirect to login if not logged in
    return <Navigate to="/login" replace />;
  }

  // Render the protected content
  return children;
}