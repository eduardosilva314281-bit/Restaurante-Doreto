# 005. Cardápio e reservas no banco

**Status:** aprovada  
**Altera:** 002, 003

## Problema e objetivo

O dono do restaurante quer que as reservas fiquem guardadas e que ele possa alterar o cardápio pelo site, sem depender de alguém mexer no código (briefing-02). O cardápio deve vir do banco de dados (não mais de um array fixo em JavaScript) e a reserva deve ser gravada no banco. O cliente deve ver um aviso de consentimento sobre o uso do telefone apenas para reservas (briefing-02).

## Requisitos

O visitante (cliente) pode:
- Ver o cardápio vindo do banco de dados, agrupado por categoria, com nome, descrição, preço, foto e disponibilidade
- Preencher o formulário de reserva e enviar, com os dados gravados no banco
- Ler o aviso de consentimento sobre o uso do telefone para reservas

O dono (logado no painel) pode:
- Ver todas as reservas cadastradas
- Marcar pratos como disponíveis ou indisponíveis

## Regras de negócio

- RN01: O cardápio é lido da tabela `pratos` do Supabase, não de um array fixo em JavaScript.
- RN02: A reserva é gravada na tabela `reservas` do Supabase ao ser enviada (não é mais simulação).
- RN03: Antes de enviar a reserva, o visitante deve marcar o checkbox de consentimento: "Concordo que meu telefone seja guardado apenas para a reserva" (briefing-02). Sem a marcação, o envio é bloqueado.
- RN04: A reserva aceita no máximo 8 pessoas (tabela `reservas` tem CHECK `pessoas <= 8`).
- RN05: A reserva só pode ser feita a partir de amanhã (validação no servidor).
- RN06: A reserva pode ser feita com no máximo 30 dias de antecedência (validação no servidor).
- RN07: O restaurante não abre às segundas-feiras; não é possível reservar para segunda (validação no servidor).
- RN08: Horários de terça a sábado: almoço 11h30–14h30 e jantar 18h30–22h, de 30 em 30 minutos.
- RN09: Horários de domingo: apenas almoço 11h30–14h30, de 30 em 30 minutos.
- RN10: São obrigatórios: nome, telefone, dia, horário, quantidade de pessoas e consentimento.
- RN11: A observação é opcional e curta (máximo 200 caracteres).
- RN12: O visitante (anon) nunca lê dados pessoais de outras reservas (RLS na tabela `reservas`).
- RN13: A tabela `pratos` permite leitura pública (anon) e escrita apenas pelo servidor (service_role via Next.js).

## Fora do escopo

- Cadastro ou login de clientes
- Confirmação por e-mail ou WhatsApp
- Editar endereço e horário de funcionamento pelo painel (continuam no código)
- Cadastrar pratos novos ou mudar preços pelo painel (ficam para a spec 006)

## Critérios de aceite

- O cardápio carrega da tabela `pratos` do Supabase (não de arquivo JS fixo).
- Cada prato exibe nome, descrição, preço formatado (R$ XX,XX), foto e indicação de disponibilidade.
- O prato "Peixe grelhado" aparece como indisponível hoje (disponivel = false no banco).
- O formulário de reserva envia os dados para o banco e exibe confirmação na tela.
- Sem marcar o checkbox de consentimento, o botão de envio fica desabilitado e exibe erro abaixo do campo.
- Reservas com mais de 8 pessoas são rejeitadas (erro abaixo do campo pessoas).
- Reservas para segunda-feira são rejeitadas.
- Reservas para hoje ou datas passadas são rejeitadas.
- Reservas com mais de 30 dias de antecedência são rejeitadas.
- Apenas horários de 30 em 30 minutos dentro dos períodos válidos são aceitos.
- A observação aceita no máximo 200 caracteres.
- Teste de permissão (visitante anon): não consegue ler reservas de outros clientes na tabela `reservas`.
- Teste de permissão (dono logado): consegue ler todas as reservas na tabela `reservas`.
- O console do navegador não mostra erros.
- O site é responsivo: testado em computador (1280px), tablet (768px) e celular (375px).
- A navegação pelo teclado (Tab e Enter) funciona em todos os campos, botões e o checkbox de consentimento.
- Todas as imagens têm texto alternativo.