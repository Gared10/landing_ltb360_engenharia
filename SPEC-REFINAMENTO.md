# Refinamento da landing page da LTB360 Engenharia

## Problema

A página atual concentra a navegação na rolagem e na ação de orçamento da abertura. Quem já sabe qual serviço procura precisa percorrer a página para encontrá-lo. Os diferenciais e o processo de atendimento precisam ficar mais claros para quem está avaliando a LTB360.

## Solução

Adicionar navegação por seção e acesso ao WhatsApp no cabeçalho. Refinar a composição visual com a paleta existente e a fotografia fornecida. Dar mais destaque aos diferenciais e, em seguida, explicar como a solicitação chega ao diagnóstico no local quando necessário.

## Histórias de usuário

1. Como responsável pela manutenção, quero um cabeçalho visível durante a rolagem, para chegar rapidamente à seção de manutenção ou solicitar orçamento.
2. Como comprador, quero acessar **Diferenciais** e **Locação e peças** pelo menu, para encontrar diretamente o conteúdo que procuro.
3. Como visitante no celular, quero abrir e fechar um menu recolhível, para navegar com espaço suficiente para ler a página.
4. Como visitante que usa teclado, quero saber se o menu está aberto, identificar o foco e acessar a seção escolhida, para navegar com autonomia.
5. Como responsável por uma empilhadeira parada, quero abrir **Como funciona o atendimento** a partir da seção de manutenção, para entender o processo antes de contactar a equipe.
6. Como potencial cliente, quero ler os diferenciais antes das etapas do atendimento, para entender a proposta da LTB360.
7. Como cliente de manutenção, quero saber o que informar pelo WhatsApp e quando a visita é combinada, para iniciar a solicitação com os dados certos.

## Decisões de implementação

- Manter Next.js e CSS próprio. Organizar cabeçalho, rodapé e seções em componentes, com a página de entrada responsável pela composição. Centralizar o número e as mensagens do WhatsApp. Restringir a interatividade do menu móvel ao cabeçalho.
- O cabeçalho permanece visível durante a rolagem e mostra o logo e o CTA **Solicitar Orçamento**. O CTA leva ao WhatsApp **(11) 95985-6400**, com a mesma mensagem de manutenção da abertura, pedindo bairro, marca, modelo e motivo do contato.
- No desktop, exibir os links **Manutenção**, **Diferenciais** e **Locação e peças**. No celular, recolher os links em um menu acionado por botão. O botão indica o estado aberto ou fechado, e o menu fecha ao selecionar uma seção. Posicionar os destinos das âncoras de forma que os títulos permaneçam visíveis abaixo do cabeçalho.
- Usar a ordem **abertura → manutenção → diferenciais → como funciona o atendimento → locação e peças**. A seção de manutenção inclui um link para **Como funciona o atendimento**.
- Apresentar os diferenciais em uma faixa de largura total, com fundo distinto e três colunas no desktop. No celular, empilhar os itens. Preservar os três diferenciais aprovados e a linguagem comercial da spec original.
- Apresentar o atendimento em três etapas: o cliente envia os dados pelo WhatsApp, a equipe avalia a solicitação e, quando necessário, combina o diagnóstico no local.
- Refinar o visual industrial com mais destaque para a foto original na abertura, composições distintas por seção, espaçamento consistente e laranja reservado aos destaques e às ações. Manter a imagem de serviços na manutenção e a paleta `#F05A28`, `#0B0C0E`, `#17191D`, `#34383F`.
- Configurar o ESLint para Next.js e TypeScript, manter a checagem de tipos independente e atualizar o lockfile ao instalar as dependências.

## Critérios de aceite e testes

- No navegador, conferir que as três âncoras do menu chegam aos títulos corretos e que o cabeçalho permanece visível. No celular, verificar abertura, fechamento, estado acessível, foco por teclado e fechamento após selecionar um link.
- Conferir que **Solicitar Orçamento** aparece no cabeçalho e abre o mesmo número com a mesma mensagem da CTA da abertura. Validar os links de locação e peças com suas mensagens específicas, sem enviar mensagens.
- Verificar a ordem das seções e das etapas de atendimento e o destino do link na seção de manutenção. Conferir em celular e desktop a legibilidade, o carregamento das imagens, o foco visível e a ausência de rolagem horizontal.
- Executar lint, checagem de tipos, build e os testes Playwright. Atualizar os testes anteriores para considerar a segunda ação de orçamento e a nova ordem das seções.

## Fora de escopo

- Migração para Tailwind, Radix ou uma biblioteca de componentes.
- Novos depoimentos, analytics, formulários, publicação ou hospedagem.

## Estado inicial

A refatoração por componentes, a centralização do WhatsApp e o conteúdo inicial do fluxo de atendimento já estão no projeto. O cabeçalho atual voltou à versão com apenas a marca. A configuração de ESLint existe e a instalação das dependências e o lint ainda precisam ser verificados.
