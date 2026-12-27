# Cadastro de Usuários

Aplicação front-end de cadastro de usuários desenvolvida com React e Vite, integrada a uma API REST.

## Funcionalidades
- Cadastrar usuário com nome, idade e e-mail (`POST /usuarios`)
- Listar usuários cadastrados (`GET /usuarios`), com avatar gerado a partir do nome
- Excluir usuário (`DELETE /usuarios/:id`), atualizando a lista na tela
- Navegação entre telas com React Router

## Tecnologias
- React
- Vite
- React Router DOM
- Axios (consumo de API REST)
- styled-components
- ESLint

## Estrutura
- `src/pages/Home` — tela de cadastro
- `src/pages/ListUsers` — tela de listagem e exclusão
- `src/components` — componentes reutilizáveis (Button, Title, Background, TopBackground)
- `src/services/api.js` — configuração do Axios
- `src/routes.jsx` — rotas da aplicação
