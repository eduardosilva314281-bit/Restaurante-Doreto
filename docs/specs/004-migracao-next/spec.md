# 004. Migração para Next.js

**Status:** aprovada  
**Altera:** 001, 002, 003

## Problema e objetivo

O site atual é HTML, CSS e JavaScript puro (versão 0.1). Ele não consegue guardar reservas nem proteger o painel do dono. O ADR 0001 (versão 0.2) define a nova stack: Next.js com App Router, JavaScript sem TypeScript, Supabase como banco e API de dados. O site deve manter o mesmo visual (ADR 0002) e o mesmo comportamento das specs 001 a 003, mas agora rodando com Next.js e conectado ao Supabase.

## Requisitos

O usuário pode:
- Ver a landing page com apresentação da casa, horário e contato (espec 001)
- Ver o cardápio digital agrupado por categoria, com nome, descrição, preço, foto e disponibilidade (espec 002)
- Preencher o formulário de reserva com validação de todas as regras de negócio (espec 003)

## Regras de negócio

- RN01: O site é construído em Next.js com App Router e JavaScript (sem TypeScript), conforme ADR 0001.
- RN02: O visual segue o ADR 0002: cor principal #0e13a4, fundo creme claro, textos marrom escuro, títulos serifa, corpo sem serifa, desktop first.
- RN03: A ordem da página é: cabeçalho fixo com menu, início, sobre, cardápio, reservas, contato/horários, rodapé.
- RN04: Todo comportamento da espec 001 (landing page) é preservado.
- RN05: Todo comportamento da espec 002 (cardápio digital) é preservado.
- RN06: Todo comportamento da espec 003 (reserva de mesa) é preservado.
- RN07: O site roda local com `npm run dev` e será publicado na Vercel.
- RN08: Não usamos o Supabase Auth nesta versão (conforme ADR 0001).
- RN09: As rotas /admin são protegidas por Next.js Middleware (`middleware.ts`), que redireciona visitantes sem sessão válida para /admin/login.
- RN10: A chave secreta `SUPABASE_SECRET_KEY` fica em `.env.local` (servidor apenas), nunca com prefixo `NEXT_PUBLIC_`, nunca no código (rules/08).

## Fora do escopo

- Banco de dados para reservas e cardápio (fica para a spec 005)
- Painel administrativo do dono (fica para a spec 006)
- Login de clientes, cadastro de clientes, pagamento, delivery

## Critérios de aceite

- O site abre localmente com `npm run dev` sem erros no console do navegador.
- A landing page exibe nome, frase, endereço, telefone e horário completo (mesmo que a espec 001).
- Clicar no botão reservar direciona para a seção de reserva de mesa na mesma página.
- O cardápio exibe as 4 categorias com nome, descrição, preço, foto e disponibilidade de cada prato (mesmo que a espec 002).
- O prato "Peixe grelhado" aparece como indisponível hoje.
- O formulário de reserva aceita preenchimento e valida todas as regras de negócio (mesmo que a espec 003).
- O console do navegador não mostra erros.
- O site é responsivo: testado em computador (1280px), tablet (768px) e celular (375px).
- A navegação pelo teclado (Tab e Enter) funciona em todos os campos e botões.
- Todas as imagens têm texto alternativo.