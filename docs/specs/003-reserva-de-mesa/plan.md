# 003. Reserva de Mesa — Plano

## Objetivo
Implementar formulário de reserva (simulação, sem persistência) com validação de todas as regras de negócio: limite de pessoas, dias permitidos, horários, campos obrigatórios.

## Arquivos envolvidos
- `index.html` — seção `#reservas` com formulário (nome, telefone, dia, horário, pessoas, observação)
- `css/estilos.css` — formulário com rótulo acima do campo e erro abaixo
- `js/app.js` — gerar horários de 30 em 30 min conforme dia; validar envio; mostrar confirmação na tela

## Como cada regra de negócio (RN) será cumprida
- RN01: `<input type="number" min="1" max="8">` para quantidade de pessoas
- RN02: Se mais de 8 (digitado manualmente), aviso "ligue para 44 998823049" e bloqueia envio
- RN03: `<input type="date" min="amanhã">` + validação JS rejeita hoje ou datas passadas
- RN04: `<input type="date" max="hoje + 30 dias">` + validação JS rejeita > 30 dias
- RN05: Validação JS rejeita segunda-feira (erro abaixo do campo dia)
- RN06: Terça a sábado: `<select>` preenche almoço 11:30–14:30 e jantar 18:30–22:00 (de 30 em 30 min)
- RN07: Domingo: apenas almoço 11:30–14:30
- RN08: Horários gerados de 30 em 30 minutos por JS
- RN09: `required` em nome, telefone, dia, horário, pessoas; validação de envio mostra erro abaixo do campo faltante
- RN10: `<textarea>` opcional com `maxlength` (curto)
- RN11: Submit → mensagem de confirmação na tela; dados não são salvos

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

## Layout (ADR 0002)
- Formulário com rótulo (label) acima de cada campo
- Mensagem de erro abaixo do campo inválido
- Botão de envio com cor principal `#0e13a4`
