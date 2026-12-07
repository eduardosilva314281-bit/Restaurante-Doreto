# 004. Migração para Next.js — Plano

## Objetivo
Migrar o site da versão 0.1 (HTML/CSS/JS puro) para Next.js com App Router, mantendo o mesmo visual (ADR 0002) e o mesmo comportamento das specs 001 a 003, conectado ao Supabase.

## Arquivos envolvidos
- Criar: `package.json`, `app/layout.js`, `app/page.js`, `app/globals.css`, `lib/supabase/client.js`, `lib/supabase/server.js`, `middleware.ts`
- Mover: `imagens/` → `public/imagens/`
- Atualizar caminhos de foto no cardápio (ex: `imagens/cardapio/x.jpg` → `/imagens/cardapio/x.jpg`)
- Manter como backup: `index.html`, `css/`, `js/` (apenas após confirmação do dono)

## Como cada RN será cumprida
- RN01: Next.js com App Router e JavaScript (sem TypeScript).
- RN02: `app/globals.css` com as mesmas variáveis e regras do `css/estilos.css` (cor #0e13a4, fundo creme, texto marrom, títulos serifa, corpo sans-serif).
- RN03: Ordem da página em `app/page.js`: cabeçalho → início → sobre → cardápio → reservas → contato → rodapé.
- RN04-RN06: Mesmo comportamento da espec 001, 002, 003 (landing, cardápio, reserva).
- RN07: `npm run dev` roda localmente.
- RN08: Não usamos Supabase Auth.
- RN09: `middleware.ts` protege rotas `/admin`.
- RN10: `SUPABASE_SECRET_KEY` em `.env.local` (servidor apenas).

## Critérios de aceite
- Site abre com `npm run dev` sem erros no console.
- Landing page exibe nome, frase, endereço, telefone, horário (mesmo que a espec 001).
- Botão reservar direciona para a seção de reservas na mesma página.
- Cardápio exibe 4 categorias com nome, descrição, preço, foto e disponibilidade (mesmo que a espec 002).
- Peixe grelhado aparece como indisponível.
- Formulário de reserva valida todas as regras (mesmo que a espec 003).
- Console sem erros.
- Responsivo: 1280px, 768px, 375px.
- Navegação por teclado (Tab e Enter) funciona.
- Todas as imagens têm texto alternativo.

## Ordem de trabalho
1. Criar `package.json` com dependências permitidas (ADR 0001).
2. Instalar dependências (`npm.cmd install`).
3. Criar `app/layout.js`, `app/globals.css`, `app/page.js`.
4. Mover `imagens/` para `public/imagens/`.
5. Criar `lib/supabase/client.js` e `lib/supabase/server.js`.
6. Criar `middleware.ts`.
7. Testar `npm run dev`.
8. Pedir confirmação antes de apagar `index.html`, `css/`, `js/`.