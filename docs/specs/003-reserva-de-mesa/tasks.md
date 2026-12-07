# 003. Reserva de Mesa — Tarefas

- [ ] Criar seção `#reservas` no `index.html` com formulário completo
- [ ] Implementar geração de horários (30 em 30 min) conforme dia da semana em `js/app.js`
- [ ] Implementar validações RN01 a RN11 em `js/app.js`
- [ ] Estilizar formulário (rótulo acima, erro abaixo) em `css/estilos.css`
- [ ] Testar critérios de aceite (regras/03): 1280px, 768px, 375px; navegação por teclado; label em campos
- [ ] Marcar spec 003 como concluída e registrar no histórico

### Testes
- [ ] Preencher e enviar formulário com todos os campos obrigatórios
- [ ] Preencher observação opcional curta
- [ ] Tentar reserva para segunda-feira → deve rejeitar
- [ ] Tentar reserva para hoje → deve rejeitar
- [ ] Tentar reserva para 31 dias à frente → deve rejeitar
- [ ] Tentar reserva para 30 dias à frente → deve aceitar
- [ ] Verificar horários de 30 em 30 min (almoço e jantar ter–sáb; só almoço dom)
- [ ] Tentar 9 pessoas → aviso de ligação para 44 998823049
- [ ] Tentar 8 pessoas → deve aceitar
- [ ] Enviar reserva → confirmação na tela, dados não salvos
- [ ] Testar em 1280px, 768px, 375px
- [ ] Testar navegação por Tab e Enter
- [ ] Verificar label em todos os campos
