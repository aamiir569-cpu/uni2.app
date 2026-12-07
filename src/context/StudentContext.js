import { createContext, useContext } from "react";

export const StudentContext = createContext(undefined);

export function useStudentContext() {
  const context = useContext(StudentContext);

  if (!context) {
    throw new Error("useStudentContext must be used within a StudentProvider");
  }

  return context;
}
