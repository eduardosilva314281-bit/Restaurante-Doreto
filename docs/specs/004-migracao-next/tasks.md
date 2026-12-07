# 004. Migração para Next.js — Tarefas

- [x] 1. Criar `package.json` com dependências permitidas pelo ADR 0001 (next, react, react-dom, @supabase/supabase-js, @supabase/ssr)
- [x] 2. Instalar dependências (`npm.cmd install`)
- [x] 3. Criar `app/layout.js` (raiz do Next.js com metadata e fontes)
- [x] 4. Criar `app/globals.css` (migração de `css/estilos.css`, ADR 0002)
- [x] 5. Criar `app/page.js` (página única: cabeçalho, início, sobre, cardápio, reservas, contato, rodapé)
- [x] 6. Mover `imagens/` para `public/imagens/` e atualizar caminhos de foto
- [x] 7. Criar `lib/supabase/client.js` (cliente do navegador, chave pública)
- [x] 8. Criar `lib/supabase/server.js` (cliente do servidor, chave secreta)
- [x] 9. Criar `middleware.ts` (protege rotas /admin)
- [~] 10. Testar `npm run dev` — site abre sem erros no console (bloqueado: incompatibilidade Node.js v26 com Next.js, ver nota abaixo)
- [ ] 11. Verificar critérios de aceite da espec 001 (landing page)
- [ ] 12. Verificar critérios de aceite da espec 002 (cardápio digital)
- [ ] 13. Verificar critérios de aceite da espec 003 (reserva de mesa)
- [ ] 14. Verificar responsividade (1280px, 768px, 375px)
- [ ] 15. Verificar navegação por teclado (Tab e Enter)
- [ ] 16. Verificar texto alternativo em todas as imagens
- [ ] 17. Pedir confirmação para apagar `index.html`, `css/`, `js/` (após site funcionar)

## Notas
- Tarefa 10 bloqueada: o ambiente tem Node.js v26.14.0, que é incompatível com Next.js 14/15. Os erros incluem módulos internos faltando (`require-hook`, `picocolors`, `server/lib/utils`). Todo o código da Next.js está implementado e pronto para ser testado em um ambiente com Node.js compatível (LTS 18.x ou 20.x).
- Não foram criados stubs/hacks no `node_modules/` para contornar o problema, pois não são solução válida.

## Testes
- Todo critério de aceite vira pelo menos um teste (rules/03).
- Testar casos de fronteira: 8 pessoas (ok), 9 pessoas (bloqueia); amanhã (ok), hoje (bloqueia); 30 dias (ok), 31 dias (bloqueia); segunda-feira (bloqueia).
- Testar em 3 larguras: computador, tablet, celular.
- Testar navegação só pelo teclado.
- Registrar resultados nesta seção.