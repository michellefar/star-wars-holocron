# Star Wars Holocron - App React + TypeScript

Uma aplicação React com **TanStack Router** (file-based routing) que lista e exibe detalhes dos personagens de Star Wars usando a API pública SWAPI.

## 📋 Pré-requisitos

- **Node.js 18+** e **npm** instalados
- Editor de código (recomendado: VS Code)
- Conhecimento básico de React + TypeScript

## 🚀 Instalação e Execução

1. Clone o repositório:
```bash
git clone <seu-repositorio>
cd star-wars-holocron
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

A aplicação abrirá em `https://localhost:5173/` automaticamente.

## 🏗️ Estrutura do Projeto

```
star-wars-holocron/
├── app/
│   ├── index.css                 # Estilos globais
│   ├── types.ts                  # Tipos TypeScript
│   ├── utils.ts                  # Funções auxiliares
│   └── routes/
│       ├── __root.tsx            # Layout raiz
│       ├── __root.css            # Estilos do layout
│       ├── index.tsx             # Página inicial (lista)
│       ├── personagem.$id.tsx    # Página de detalhes
│       └── personagem.css        # Estilos do detalhe
├── src/
│   └── main.tsx                  # Entry point
├── index.html                    # Template HTML
├── package.json                  # Dependências
├── tsconfig.json                 # Configuração TypeScript
└── vite.config.ts                # Configuração Vite
```

## 🎯 Rotas Principais

- **`/`** – Lista todos os personagens de Star Wars
- **`/personagem/:id`** – Exibe detalhes de um personagem específico

## 🛠️ Scripts Disponíveis

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Build para produção
npm run preview  # Preview do build
```

## 📚 Conceitos Chave

### Roteamento Baseado em Arquivos
O TanStack Router infere as rotas pelos nomes dos arquivos em `app/routes/`:
- `index.tsx` → rota `/`
- `personagem.$id.tsx` → rota `/personagem/:id`

### Loaders
Cada rota pode ter um `loader` que busca dados antes de renderizar:
```typescript
export const Route = createFileRoute('/')({
  loader: fetchPersonagens,
  component: Index,
});

function Index() {
  const personagens = Route.useLoaderData();
  // ...
}
```

### Hooks Principais
- **`Route.useLoaderData()`** – Acessa dados carregados pelo loader
- **`Route.useParams()`** – Acessa parâmetros da URL
- **`useNavigation()`** – Rastreia estado de navegação (pending, etc.)

## 🌐 API Utilizada

A aplicação consome a **SWAPI** (The Star Wars API):
- **Base URL**: `https://swapi.dev/api/`
- **Endpoint**: `/people/` – Lista todos os personagens

## 📝 Exemplo de Implementação

### Adicionar Nova Rota
1. Crie um arquivo em `app/routes/` (ex: `filmes.tsx`)
2. Implemente a rota com `createFileRoute`:
```typescript
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/filmes')({
  component: Filmes,
});

function Filmes() {
  return <h2>Filmes de Star Wars</h2>;
}
```
3. A rota será automaticamente disponível em `/filmes`

## 🎨 Customização

### Alterar Cores
Edite as variáveis de cor em `app/index.css`:
```css
a { color: #ffe81f; }  /* Amarelo Jedi */
```

### Adicionar Fonte
Modifique `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=SuaFonte&display=swap" rel="stylesheet" />
```

## 🤝 Padrões do Projeto

- **Separação de concerns**: tipos em `app/types.ts`, helpers em `app/utils.ts`
- **CSS modular**: cada rota tem seu próprio arquivo CSS (`route.css`)
- **TypeScript strict**: verificação rigorosa de tipos
- **Importações absolutas**: imports a partir de `app/`

## 📖 Documentação Adicional

- [TanStack Router](https://tanstack.com/router/latest)
- [React 18](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vitejs.dev)
- [SWAPI](https://swapi.dev)

## 📝 Licença

Este projeto é fornecido como parte do trabalho final da disciplina de WEB.

---

**Desenvolvido com React, TypeScript e TanStack Router** ✨
