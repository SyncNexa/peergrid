import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "You're attempting to use useAuth outside of AuthProvider context"
    );
  }
  return context;
}
