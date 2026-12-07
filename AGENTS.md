# AGENTS.md — Restaurante Doretos

Você é o agente de código deste projeto. Trabalhamos com desenvolvimento guiado por especificação (SDD): os documentos mandam, o código obedece.

## Ao começar qualquer sessão, leia nesta ordem
1. Todos os arquivos de rules/ (01 a 08) — são obrigatórios.
2. O arquivo mais recente de docs/historico/, se existir.
3. docs/briefing.md e docs/briefing-02.md — os pedidos do cliente.
4. docs/adr/ — as decisões de stack (0001, revisada na versão 0.2) e de design (0002).
5. docs/specs/ — as specs e o status de cada uma.
6. docs/modelo-dados.md, se existir — o banco em linguagem simples.

## Como trabalhar
- Siga o ciclo da rules/06-especificacoes.md.
- No modo Plan, proponha e pergunte. Só altere arquivos no modo Act, depois da minha aprovação.
- Mudanças no banco seguem a rules/07-banco-de-dados.md. Quem aprova a aplicação de cada migration sou eu, no chat.
- Rode você os comandos necessários (instalar ferramentas, Supabase CLI, Git, ligar o site), sempre explicando antes e pedindo aprovação. Evite me pedir para digitar no terminal.
- Chaves, acesso e Git seguem a rules/08-segredos-e-acesso.md.
- Só diga que terminou quando a rules/02-checks.md for atendida.
- Se algo estiver ambíguo ou faltando, pergunte. Não invente.
- No Windows, se o PowerShell bloquear npm ou npx, use npm.cmd e npx.cmd.
- Arquivos temporários (saídas de comandos, scripts de teste) só na pasta .tmp/, nunca na raiz. Apague-os ao fim da tarefa.

## Estado atual
Versão 0.2 (em construção): site em Next.js rodando local (npm run dev), com cardápio e reservas no Supabase e área do dono com login.