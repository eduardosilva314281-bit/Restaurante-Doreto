# 002. Cardápio Digital

**Status:** aprovada

## Problema e objetivo

O cardápio circula em PDF pelo WhatsApp e fica desatualizado. O cliente precisa consultar o cardápio no site, separado por categoria, com preço e foto, e saber quais pratos estão disponíveis hoje.

## Requisitos

O usuário pode:
- Ver o cardápio separado por categoria (Entradas, Pratos, Sobremesas, Bebidas)
- Ver o nome, descrição, preço e foto de cada prato
- Ver se cada prato está disponível hoje ou não

## Regras de negócio

- RN01: O cardápio deve ser exibido agrupado pelas categorias do briefing
- RN02: Cada prato deve exibir nome, descrição, preço e foto
- RN03: Cada prato deve indicar se está disponível hoje ("Tem hoje?")
- RN04: Pratos não disponíveis hoje devem ser sinalizados como indisponíveis
- RN05: Os pratos, preços, descrições, destaques e disponibilidade são os listados no briefing (tabela "Cardápio de hoje")

## Fora do escopo

- Pedidos pelo site, carrinho ou checkout
- Painel administrativo para alterar o cardápio
- Banco de dados

## Critérios de aceite

- O usuário visualiza o cardápio agrupado nas categorias: Entradas, Pratos, Sobremesas, Bebidas
- Cada prato exibe nome, descrição, preço, foto e indicação de disponibilidade
- O prato "Peixe grelhado" aparece como indisponível hoje (não disponível)
- Os preços exibidos correspondem aos valores do briefing (ex.: Bolinho de bacalhau 34,00; Parmegiana de frango 46,00; Pudim de leite 16,00)