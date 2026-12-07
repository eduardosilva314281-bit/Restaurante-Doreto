# 0002. Design do Sistema

**Status:** aceita

## Contexto

Conforme o briefing do projeto, estamos desenvolvendo um site institucional para restaurante, com foco em apresentar o cardápio, permitir reservas e exibir informações de contato e horários. A experiência visual deve transmitir acolhimento e profissionalismo, funcionando bem tanto em computadores quanto em dispositivos móveis.

## Decisão

- **Cores:** cor principal `#0e13a4` (azul escuro); fundo creme claro; textos em marrom escuro; rodapé escuro.
- **Clima visual:** acolhedor, com cantos arredondados, sombras suaves e bastante espaço entre as seções.
- **Tipografia:** fontes do sistema; títulos com serifa; textos corporais sem serifa.
- **Estratégia responsiva:** desktop first — pensado para o computador e adaptado para tablet e celular.
- **Estrutura da página:** página única, nesta ordem: cabeçalho fixo com menu, início, sobre, cardápio, reservas, contato e horários, rodapé.
- **Componentes:** botão; filtro em pílulas; cartão de prato com foto 4:3; formulário com rótulo acima do campo e erro abaixo.

## Alternativas consideradas

- **Cores alternativas:** paleta com cores vibrantes (vermelho, laranja, amarelo) — descartada por não transmitir o clima acolhedor e sofisticado desejado.
- **Tipografia alternativa:** fontes customizadas via Google Fonts — descartada por aumentar o tempo de carregamento e criar dependência externa; fontes do sistema são mais rápidas e nativas ao usuário.
- **Mobile first:** começar pelo celular e expandir para desktop — descartada porque o público-alvo acessa principalmente pelo computador para reservas e consulta do cardápio.
- **Páginas múltiplas:** separar início, cardápio e reservas em páginas distintas — descartada porque a página única oferece navegação mais fluida e simples para um restaurante de porte pequeno/médio.
- **Cartão de prato com foto 1:1 ou 16:9:** descartado porque o formato 4:3 equilibra melhor a apresentação do prato com o layout da grade de cardápio.

## Consequências

- **Positivas:** identidade visual coesa e acolhedor; boa performance por usar fontes do sistema e pouca dependência externa; experiência consistente entre desktop, tablet e celular; componentes reutilizáveis e de fácil manutenção.
- **Negativas:** o desktop first pode exigir ajustes adicionais para otimizar totalmente a experiência em telas muito pequenas; a página única pode se tornar longa à medida que o cardápio cresce.
- **Riscos:** a cor principal `#0e13a4` precisa de contraste adequado com o fundo creme claro para garantir acessibilidade (WCAG) nos textos e botões.