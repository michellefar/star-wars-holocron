**Overview**

Este repositório, atualmente, contém apenas o arquivo `App Star Wars.txt` com um tutorial. O tutorial descreve a aplicação React + TypeScript que usa TanStack Router (file-based routing) e coloca os arquivos de rota em `app/` (não `src/`). Antes de fazer mudanças invasivas, confirme se devemos criar/rodar o scaffold sugerido ou trabalhar em um repositório já inicializado.

**Arquitetura (o que procurar)**
- **Roteamento baseado em arquivos**: rotas em `app/routes/` com nomes semânticos — por exemplo `app/routes/__root.tsx`, `app/routes/index.tsx`, `app/routes/personagem.$id.tsx`.
- **Layout raiz**: `app/routes/__root.tsx` exporta uma rota root (ex.: `createRootRoute`) e importa `app/routes/__root.css`.
- **Entrypoint CSS**: `app/index.css` é importado em `app/root.tsx` (global styles).
- **Loaders e hooks TanStack**: loaders ligados à rota (prop `loader`) e consumo via `Route.useLoaderData()`; parâmetros via `Route.useParams()`.
- **Helpers e tipos**: utilitários estão em arquivos como `app/utils.ts` (ex.: `extrairId(url)`) e tipos em `app/types.ts` (`Personagem`, `SwapiPeopleResponse`).

**Fluxos de trabalho descobertos**
- **Criar projeto (documentado no arquivo)**: `npx create-react-router@latest` → escolha React + TypeScript → `cd <project>` → `npm install`.
- **Desenvolvimento**: `npm run dev` (servidor de desenvolvimento em `https://localhost:5173/`).
- **Fetch externo**: a app consome a API pública SWAPI (`https://swapi.dev/api/people/`).

**Padrões e convenções do projeto**
- **Pasta `app/` em vez de `src/`**: todo o roteamento e arquivos de UI ficam sob `app/`.
- **Nomes de arquivo inferem rota**: `index.tsx` → `/`, `personagem.$id.tsx` → `/personagem/:id` (a biblioteca infere o caminho).
- **CSS local por rota**: cada rota pode ter seu CSS em `app/routes/<route>.css` e o root importa `app/index.css`.
- **Separação clara de concerns**: `app/types.ts` (tipos), `app/utils.ts` (helpers), rotas apenas para composição/loader/UI.

**Regras para agentes**
- **Antes de scaffolding**: confirme com o mantenedor se deve inicializar o projeto (usar `create-react-router`) ou apenas editar um repositório existente. Não crie repositório público sem permissão.
- **Ao adicionar/editar rotas**: mantenha os nomes e localizações em `app/routes/` — alterações de nome afetam o mapeamento de rotas.
- **Ao adicionar CSS global**: importe em `app/root.tsx` com `import './index.css';` para evitar estilos perdidos.
- **Testes manuais**: após mudanças em rotas ou loaders, execute `npm run dev` e verifique uma rota simples (`/` e `/personagem/1`).

**Exemplos concretos (extraídos do tutorial)**
- Criar rota de detalhe: `app/routes/personagem.$id.tsx` exporta `Route = createFileRoute('/personagem/$id')({ component: DetalhePersonagem })` e usa `const { id } = Route.useParams()`.
- Loader na rota de lista: `export const Route = createFileRoute('/')({ loader: fetchPersonagens, component: Index })` e `const personagens = Route.useLoaderData()`.

**Observações finais**
- Repositório atual não contém código do app — apenas o roteiro (`App Star Wars.txt`). Antes de fazer mudanças de código significativas, peça ao responsável: (A) link para o repositório com o scaffold, ou (B) autorização para rodar `npx create-react-router@latest` e commitar o scaffold.
- Se desejar, eu posso: (1) criar o scaffold inicial (React + TypeScript + TanStack Router) e commitar, ou (2) gerar um checklist de arquivos mínimos (`app/root.tsx`, `app/index.css`, `app/routes/__root.tsx`, `app/routes/index.tsx`, `app/routes/personagem.$id.tsx`, `app/utils.ts`, `app/types.ts`).

---
Por favor, revise este arquivo e diga se quer que eu: gerar o scaffold agora, criar os arquivos mencionados, ou apenas aguardar o repositório final. Se faltar contexto, informe o link do repositório alvo ou preferências de configuração (Yarn/pnpm, port, etc.).
