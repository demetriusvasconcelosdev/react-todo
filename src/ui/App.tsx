import { useWorkspace } from "./useWorkspace";
import { browserStorage } from "../infrastructure/browserStorage";
export function App() {
  const { tasks, add, toggle, remove, done } = useWorkspace(browserStorage);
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
          add(text);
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
              onChange={() => toggle(t.id)}
            />
            <span>{t.text}</span>
          </label>
          <button onClick={() => remove(t.id)}>Excluir</button>
        </article>
      ))}
    </>
  );
}
