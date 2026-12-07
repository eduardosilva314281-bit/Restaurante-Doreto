# 003. Reserva de Mesa

**Status:** aprovada

## Problema e objetivo

As reservas chegam por telefone e são anotadas num caderno; algumas se perdem. O cliente precisa reservar mesa pelo site. Por enquanto é apenas uma simulação: ainda não precisa guardar nada.

## Requisitos

O usuário pode:
- Informar nome, telefone, dia, horário e quantidade de pessoas
- Informar opcionalmente uma observação curta
- Enviar a reserva (simulação, sem persistência)

## Regras de negócio

- RN01: A reserva aceita no máximo 8 pessoas por mesa
- RN02: Para mais de 8 pessoas, o usuário deve ligar para 44 998823049
- RN03: A reserva só pode ser feita a partir de amanhã
- RN04: A reserva pode ser feita com no máximo 30 dias de antecedência
- RN05: O restaurante não abre às segundas-feiras; não é possível reservar para segunda
- RN06: Terça a sábado: almoço das 11h30 às 14h30 e jantar das 18h30 às 22h (horários de reserva)
- RN07: Domingo: só almoço, das 11h30 às 14h30 (horário de reserva)
- RN08: Os horários de reserva são de 30 em 30 minutos
- RN09: São obrigatórios: nome, telefone, dia, horário e quantidade de pessoas
- RN10: A observação é opcional e curta
- RN11: Por enquanto, a reserva é apenas uma simulação e não guarda dados

## Fora do escopo

- Guardar dados da reserva em banco de dados
- Envio de e-mail ou mensagem de confirmação
- Pagamento
- Login

## Critérios de aceite

- O formulário aceita preenchimento de nome, telefone, dia, horário e quantidade de pessoas
- O formulário aceita observação opcional e curta
- O sistema rejeita reserva para segunda-feira
- O sistema rejeita reserva para hoje ou para datas passadas
- O sistema rejeita reserva com mais de 30 dias de antecedência
- O sistema aceita apenas horários de 30 em 30 minutos dentro dos períodos de almoço e jantar
- O sistema aceita reservas de até 8 pessoas
- O sistema solicita ligação para 44 998823049 quando houver mais de 8 pessoas
- Ao enviar a reserva (simulação), o usuário recebe uma confirmação na tela sem que os dados sejam armazenados