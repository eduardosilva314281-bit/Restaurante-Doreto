# 002. Cardápio Digital — Plano

## Objetivo
Exibir o cardápio agrupado por categoria, com nome, descrição, preço, foto e disponibilidade de cada prato, filtrável por pílulas.

## Arquivos envolvidos
- `index.html` — seção `#cardapio` com 4 blocos de categoria e grade de cartões; pílulas de filtro
- `css/estilos.css` — cartão de prato (foto 4:3), pílulas, grade responsiva
- `js/cardapio.js` — SOMENTE dados dos pratos (array fixo do briefing)
- `js/app.js` — renderizar cardápio a partir dos dados; filtrar por categoria via pílulas

## Como cada regra de negócio (RN) será cumprida
- RN01: Cardápio agrupado em Entradas, Pratos, Sobremesas, Bebidas (4 blocos com `<h2>`)
- RN02: Cada cartão exibe nome (`<h3>`), descrição (`<p>`), preço formatado (R$ XX,XX) e foto (``)
- RN03: Pratos com `disponivel: true` recebem badge "Disponível hoje"
- RN04: Peixe grelhado (`disponível: false`) recebe visual de indisponível (opacidade, texto "Indisponível hoje")
- RN05: Dados (nomes, preços, descrições, destaques, disponibilidade, caminhos de foto) copiados exatamente da tabela "Cardápio de hoje" do briefing, em `js/cardapio.js`

## Critérios de aceite
- Cardápio agrupado nas 4 categorias: Entradas, Pratos, Sobremesas, Bebidas
- Cada prato exibe nome, descrição, preço, foto e indicação de disponibilidade
- O prato "Peixe grelhado" aparece como indisponível hoje (não disponível)
- Os preços exibidos correspondem aos valores do briefing (ex.: Bolinho de bacalhau 34,00; Parmegiana de frango 46,00; Pudim de leite 16,00)

## Layout (ADR 0002)
- Filtro em pílulas no topo da seção cardápio
- Cartão de prato com foto 4:3, cantos arredondados, sombra suave
- Grade de 3 colunas no desktop, adaptando para tablet e celular
