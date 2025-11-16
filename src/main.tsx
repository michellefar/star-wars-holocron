import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider, createRouter, RootRoute, Route } from '@tanstack/react-router';
import RootLayout from '../app/routes/__root';
import Index from '../app/routes/index';
import DetalhePersonagem from '../app/routes/personagem.$id';
import '../app/index.css';

// Criar a rota raiz
const rootRoute = new RootRoute({
  component: RootLayout,
});

// Criar as rotas filhas
const indexRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Index,
});

const personagemRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/personagem/$id',
  component: DetalhePersonagem,
});

// Criar a árvore de rotas
const routeTree = rootRoute.addChildren([indexRoute, personagemRoute]);

// Criar o router
const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
