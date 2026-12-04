export type Task = { id: string; text: string; done: boolean };
export const completed = (tasks: Task[]) => tasks.filter((t) => t.done).length;
export function newTask(id: string, input: string): Task {
  const text = input.trim();
  if (!text) throw new Error("Empty task");
  return { id, text, done: false };
}
export const toggle = (tasks: Task[], id: string) =>
  tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
