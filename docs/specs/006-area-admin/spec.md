# 006. Área do administrador

**Status:** aprovada

## Problema e objetivo

O dono do restaurante quer um lugar só dele, com senha, para ver as reservas e gerenciar o cardápio (briefing-02). A área admin precisa de login simples (e-mail e senha), controle de sessão no servidor, proteção de rotas via proxy.js, painel com reservas e página para marcar pratos disponíveis ou não.

## Requisitos

O visitante (não logado) pode:
- Acessar a página /admin/login
- Ver erro "E-mail ou senha inválidos" se tentar login com dados errados

O dono (logado) pode:
- Acessar o painel /admin e ver reservas de hoje e das próximas datas
- Alterar o status de uma reserva (pendente, confirmada, cancelada, compareceu)
- Acessar /admin/cardapio e marcar pratos como disponíveis ou indisponíveis
- Clicar em "Sair" para encerrar a sessão

O visitante (não logado) não pode:
- Abrir /admin sem sessão válida: é redirecionado para /admin/login
- Abrir /admin/cardapio sem sessão válida: é redirecionado para /admin/login

## Regras de negócio

- RN01: A página /admin/login tem apenas campos de e-mail e senha, sem cadastro (briefing-02 e rules/08).
- RN02: O login é conferido no servidor por uma função SQL do banco (usando pgcrypto) que recebe e-mail e senha e devolve apenas o id do usuário. A chamada é feita via server action do Next.js (rules/08).
- RN03: A senha nunca é guardada em texto: só o hash com pgcrypto (rules/07 e rules/08).
- RN04: Login errado mostra apenas "E-mail ou senha inválidos", sem indicar qual campo errou (rules/08).
- RN05: Login certo cria uma sessão na tabela `sessoes`, com código aleatório e validade de 8 horas, e define um cookie httpOnly, sameSite lax. O atributo `secure` é usado apenas em produção; em desenvolvimento local (`localhost`) não é usado (rules/08).
- RN06: Todas as rotas /admin, exceto /admin/login, exigem sessão válida (rules/08).
- RN07: O Next.js Middleware (`middleware.ts` na raiz do `app/`) funciona como proxy: redireciona quem não tem cookie de sessão para /admin/login (rules/08).
- RN08: O servidor confere a sessão na tabela `sessoes` em cada página e ação do painel (rules/08).
- RN09: O painel /admin exibe reservas de hoje e das próximas datas, com botões para alterar o status (pendente, confirmada, cancelada, compareceu).
- RN10: A página /admin/cardapio permite marcar pratos como disponíveis ou indisponíveis.
- RN11: O botão "Sair" apaga a sessão da tabela `sessoes` e o cookie do navegador.
- RN12: Todo usuário cadastrado na tabela `usuarios` é dono (não existe cadastro pelo site) (rules/08).
- RN13: Não usamos o Supabase Auth (rules/08 e ADR 0001).

## Fora do escopo

- Recuperação de senha por e-mail
- Confirmação de e-mail
- Cadastro de clientes pelo site
- Login de clientes
- MFA (autenticação multifator)

## Critérios de aceite

- A página /admin/login exibe apenas campos de e-mail e senha, sem opção de cadastro.
- Tentar acessar /admin sem cookie de sessão redireciona para /admin/login (Next.js Middleware).
- Tentar acessar /admin/cardapio sem cookie de sessão redireciona para /admin/login (Next.js Middleware).
- Login com e-mail e senha corretos cria sessão na tabela `sessoes` e define cookie httpOnly (via server action).
- Login com e-mail ou senha incorretos mostra "E-mail ou senha inválidos" (sem especificar qual errou).
- O dono logado vê o painel /admin com reservas de hoje e das próximas datas.
- O dono logado consegue alterar o status de uma reserva (pendente, confirmada, cancelada, compareceu).
- O dono logado acessa /admin/cardapio e consegue marcar pratos como disponíveis ou indisponíveis.
- Clicar em "Sair" apaga a sessão da tabela e o cookie; acessar /admin depois redireciona para /admin/login.
- Teste de permissão (visitante sem sessão): não consegue ver reservas nem o cardápio admin; é redirecionado para /admin/login.
- Teste de permissão (dono logado): consegue ver reservas, alterar status e editar disponibilidade de pratos.
- Teste de permissão (outro usuário logado, se houver): todo usuário da tabela `usuarios` é dono; não existe níveis diferentes.
- O console do navegador não mostra erros nas páginas admin.
- O site é responsivo: testado em computador (1280px), tablet (768px) e celular (375px).
- A navegação pelo teclado (Tab e Enter) funciona nos formulários de login e nas páginas admin.