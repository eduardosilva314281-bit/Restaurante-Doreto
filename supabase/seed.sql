-- Seed inicial: dados do cardápio do briefing (tabela "Cardápio de hoje")
-- Executado após as migrations via `supabase db reset`

insert into public.pratos (nome, descricao, preco, categoria, disponivel, foto_url, destaque) values
  ('Bolinho de bacalhau', '6 unidades, com limão', 34.00, 'Entradas', true, 'imagens/cardapio/bolinho-bacalhau.jpg', 'Mais pedido'),
  ('Bruschetta de tomate', 'Pão italiano, tomate e manjericão', 26.00, 'Entradas', true, 'imagens/cardapio/bruschetta.jpg', 'Vegetariano'),
  ('Parmegiana de frango', 'Com arroz, fritas e molho da casa', 46.00, 'Pratos', true, 'imagens/cardapio/parmegiana.jpg', 'Mais pedido'),
  ('Risoto de cogumelos', 'Cogumelos frescos e parmesão', 52.00, 'Pratos', true, 'imagens/cardapio/risoto-cogumelos.jpg', 'Vegetariano'),
  ('Peixe grelhado', 'Legumes salteados e arroz de ervas', 58.00, 'Pratos', false, 'imagens/cardapio/peixe-grelhado.jpg', null),
  ('Pudim de leite', 'Receita da família', 16.00, 'Sobremesas', true, 'imagens/cardapio/pudim.jpg', 'Mais pedido'),
  ('Petit gâteau', 'Com sorvete de creme', 22.00, 'Sobremesas', true, 'imagens/cardapio/petit-gateau.jpg', null),
  ('Limonada suíça', '500 ml', 14.00, 'Bebidas', true, 'imagens/cardapio/limonada-suica.jpg', null);