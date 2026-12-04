import React, { useEffect, useState } from "react";
import * as domain from "../domain/tasks";
import { useWorkspace } from "../application/useWorkspace";
export function App() {
  const { tasks, set, done } = useWorkspace();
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
          set([domain.newTask(crypto.randomUUID(), text), ...tasks]);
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
              onChange={() => set(domain.toggle(tasks, t.id))}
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
