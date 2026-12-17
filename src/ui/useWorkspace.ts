import * as domain from "../domain/tasks";
import { useSaved } from "./useSaved";
import type { StoragePort } from "../application/persistence";
export function useWorkspace(store: StoragePort) {
  const [tasks, set] = useSaved<domain.Task[]>(store, []);
  const done = domain.completed(tasks);

  function add(text: string) {
    const task = domain.newTask(crypto.randomUUID(), text);
    set((current) => [task, ...current]);
  }
  const toggle = (id: string) => set((current) => domain.toggle(current, id));
  const remove = (id: string) =>
    set((current) => current.filter((task) => task.id !== id));
  return { tasks, add, toggle, remove, done };
}
