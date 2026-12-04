import { useState, useEffect } from "react";
import * as domain from "../domain/tasks";
import { useSaved } from "../infrastructure/useSaved";
export function useWorkspace() {
  const [tasks, set] = useSaved<domain.Task[]>("todo", []);
  const done = domain.completed(tasks);

  return { tasks, set, done };
}
