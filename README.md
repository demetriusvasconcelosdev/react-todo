# Todo

Create, complete and remove tasks while tracking progress.

## Run locally

Install Node 24.18+ and run `npm install`, `npm run dev` or `npm run build` for a type-checked production bundle.

The task list stays in browser storage.

## Project structure

`src/domain/tasks.ts` owns the model rules. The React screen lives in `src/ui` and the entry point mounts it. Browser integration lives in `src/infrastructure`. The application defines a storage port and validates restored state. React hooks in `src/ui` bind it to the browser adapter.

## Verification

Run `npm test` and `npm run build` with Node 24.18 or newer.

<!-- fluxo -->
## Fluxo da aplicação

Crie a tarefa de revisar a documentação e marque a caixa de conclusão. Compare a quantidade criada com a concluída.

**1. Lista inicial**

![Lista inicial](docs/fluxo/1.png)

**2. Tarefa criada**

![Tarefa criada](docs/fluxo/2.png)

**3. Uma de uma tarefa concluída**

![Uma de uma tarefa concluída](docs/fluxo/3.png)
<!-- /fluxo -->
