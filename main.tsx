import "./style.css";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

function useSaved<T>(name: string, initial: T) {
  const [state, set] = useState<T>(
    () => JSON.parse(localStorage.getItem(name) || "null") ?? initial,
  );
  useEffect(
    () => localStorage.setItem(name, JSON.stringify(state)),
    [name, state],
  );
  return [state, set] as const;
}
function money(amount: number) {
  return amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function App() {
  const [tasks, set] = useSaved<{ id: string; text: string; done: boolean }[]>(
    "todo",
    [],
  );
  const done = tasks.filter((t) => t.done).length;

  return (
    <>
      <header>
        <b>◈　Todo</b>
        
      </header>
      <h1>Minhas tarefas</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const text = String(
            new FormData(e.currentTarget).get("title"),
          ).trim();
          if (!text) return;
          set([{ id: crypto.randomUUID(), text, done: false }, ...tasks]);
          e.currentTarget.reset();
        }}
      >
        <label>
          Nova tarefa
          <input name="title" required placeholder="O que precisa ser feito?" />
        </label>
        <button>Adicionar tarefa</button>
      </form>
      <nav>
        <small>Criadas　{tasks.length}</small>
        <small>
          Concluídas　{done} de {tasks.length}
        </small>
      </nav>
      {!tasks.length && <article>Adicione uma tarefa para começar.</article>}
      {tasks.map((t) => (
        <article className="row" key={t.id}>
          <label>
            <input
              type="checkbox"
              checked={t.done}
              onChange={() =>
                set(tasks.map((x) => (x === t ? { ...x, done: !x.done } : x)))
              }
            />
            <span>{t.text}</span>
          </label>
          <button onClick={() => set(tasks.filter((x) => x !== t))}>
            Excluir
          </button>
        </article>
      ))}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
