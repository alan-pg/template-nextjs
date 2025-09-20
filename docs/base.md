Crie a base de um sistema SaaS usando Next.js 15, Tailwind CSS, Shadcn/UI, Radix UI e Framer Motion.

Requisitos:
1. Tela de login pública:
   - Login com email e senha.
   - Autenticação com JWT.
   - JWT deve ser salvo em cookies HttpOnly.

2. Estrutura de layout autenticado:
   - Sidebar fixa com menus simples.
   - Exemplo de menus com submenus.
   - Topbar com nome do usuário logado.

3. Proteção de rotas e permissões:
   - Usuário só acessa áreas autenticadas com JWT válido.
   - Implementar sistema de permissions/roles (ex: admin, user).
   - O sistema de permissões deve ser granular:
     - Cada menu, submenu e página pode ser permitido ou negado para um usuário, pode ter ou não exigencia de uma ou mais permissoes do usuario.
     - Apenas menus, submenus e páginas com permissão explícita devem aparecer e ser acessíveis.

4. Organização:
   - Utilizar Shadcn/UI para botões, inputs, cards, dropdowns.
   - Radix UI para comportamentos acessíveis.
   - Tailwind para estilização.
   - Framer Motion para animações de transição entre páginas e abertura de sidebar/submenus.

5. Estrutura mínima de páginas:
   - /login → tela pública
   - /dashboard → tela protegida com sidebar
   - Exemplo de subpágina: /dashboard/reports/daily

6. Código limpo, componentizado, com exemplos prontos de menus e submenus controlados por permissões granulares do usuário.
