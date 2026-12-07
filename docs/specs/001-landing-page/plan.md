# 001. Landing Page — Plano

## Objetivo
Implementar a seção de apresentação da casa e o botão de reserva que direciona para a seção de reserva de mesa na mesma página.

## Arquivos envolvidos
- `index.html` — seções `#inicio`, `#sobre`, `#contato`, cabeçalho fixo com menu e rodapé
- `css/estilos.css` — visual dessas seções (desktop first + media queries)
- `js/app.js` — rolagem suave do âncora do botão reservar

## Como cada regra de negócio (RN) será cumprida
- RN01: `<h1>Restaurante Doretos</h1>` na seção início e no cabeçalho
- RN02: Texto "Comida caseira, tipicas da Italia" abaixo do nome na seção início
- RN03: Endereço "Rua das Laranjeiras, 120 — Bairro Panorama" na seção contato e rodapé
- RN04: Telefone "44 998823049" na seção contato e rodapé (link `tel:`)
- RN05: Lista de horários por dia da semana na seção contato
- RN06: Botão "Reservar" com `<a href="#reservas">` (âncora da mesma página)

## Critérios de aceite
- Usuário visualiza nome, frase, endereço e telefone ao acessar a página
- Usuário visualiza horário completo de todos os dias da semana
- Clicar no botão reservar direciona para a seção de reserva de mesa

## Layout (ADR 0002)
- Cor principal `#0e13a4` em botões e links ativos; fundo creme claro; textos marrom escuro; rodapé escuro
- Títulos serifa, corpo sem serifa (fontes do sistema)
- Desktop first, media queries para tablet e celular
- Ordem da página: cabeçalho → início → sobre → cardápio → reservas → contato/horários → rodapé
