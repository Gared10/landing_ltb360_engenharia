# Landing page da LTB360 Engenharia

## Problema

Quem cuida de empilhadeiras em uma empresa em São Paulo precisa saber rapidamente se a LTB360 Engenharia atende sua região e seu equipamento, se realiza manutenção programada ou corretiva e como solicitar orçamento. A LTB360 precisa apresentar manutenção como sua oferta principal e oferecer caminhos diretos para consultas de locação e peças.

## Solução

Criar uma landing page responsiva em Next.js. A página apresenta manutenção preventiva e corretiva, explica o diagnóstico no local e encaminha solicitações de orçamento pelo WhatsApp. Locação e venda de peças aparecem depois dos diferenciais, com botões e mensagens próprios.

## Histórias de usuário

1. Como responsável pela operação, quero reconhecer a LTB360 Engenharia ao abrir a página, para saber com quem estou tratando.
2. Como responsável pela manutenção, quero identificar a oferta de manutenção de empilhadeiras na abertura, para saber se a empresa atende minha necessidade.
3. Como responsável por um galpão, quero ver que a área de atendimento é o município de São Paulo, para confirmar que meu endereço está coberto.
4. Como gestor de frota, quero saber que a empresa atende empilhadeiras elétricas e a combustão, para identificar se posso consultar sobre meu equipamento.
5. Como gestor de frota, quero informar a marca e o modelo na conversa, para confirmar o atendimento ao meu equipamento.
6. Como responsável pelo planejamento de manutenção, quero entender o que é a manutenção preventiva, para avaliar uma revisão programada.
7. Como responsável por uma empilhadeira com falha, quero identificar a manutenção corretiva, para solicitar diagnóstico e reparo.
8. Como responsável por uma empilhadeira parada no galpão, quero saber que a equipe pode diagnosticar a falha no local, para considerar o atendimento sem deslocar a máquina para a avaliação inicial.
9. Como comprador, quero conhecer os diferenciais da empresa, para avaliar a facilidade de resolver o problema, a agilidade na execução e a verificação da qualidade das peças.
10. Como responsável por uma revisão ou reparo, quero iniciar uma solicitação de orçamento pelo botão da abertura, para contactar a empresa sem procurar o telefone.
11. Como cliente de manutenção, quero abrir o WhatsApp com uma mensagem que me oriente a informar bairro, marca, modelo e motivo do contato, para enviar o contexto da solicitação.
12. Como responsável por uma operação que precisa de uma empilhadeira temporária, quero encontrar a oferta de locação, para consultar disponibilidade.
13. Como interessado em locação, quero abrir uma conversa com uma mensagem de locação, para informar o equipamento de que preciso e o período pretendido.
14. Como comprador de peças, quero identificar que a LTB360 vende peças para empilhadeiras, para consultar o componente de que preciso.
15. Como comprador de peças, quero abrir uma conversa com uma mensagem que peça a peça, a marca e o modelo da empilhadeira, para facilitar a identificação do componente.
16. Como visitante no celular, quero ler os serviços e acionar os botões sem rolagem horizontal, para pedir atendimento no próprio dispositivo.
17. Como visitante que usa teclado, quero alcançar os links comerciais e identificar o foco, para navegar e acionar o serviço desejado.
18. Como responsável pela LTB360, quero uma página com a identidade e os materiais da empresa, para apresentar os serviços com uma marca reconhecível.

## Decisões de implementação

- Desenvolver uma página pública em Next.js, com conteúdo em português do Brasil e layout responsivo.
- Seguir a ordem aprovada: abertura, manutenção preventiva e corretiva com atendimento no local, diferenciais, locação e venda de peças.
- Usar “Manutenção de empilhadeiras em São Paulo” como título principal, com “Solicitar orçamento” como ação de maior destaque. Usar “Consultar disponibilidade” na seção de locação e “Consultar peças” na seção de peças.
- Exibir “São Paulo” como cidade atendida e informar o atendimento a empilhadeiras elétricas e a combustão. Confirmar marca e modelo pelo contato, sem promessa de cobertura universal.
- Apresentar a agilidade sem prazo fixo e a verificação da qualidade das peças sem atribuir etapas específicas de conferência.
- Usar o mesmo destino de WhatsApp para os três serviços, **(11) 95985-6400**, com o número internacional **5511959856400** e uma mensagem inicial preenchida por serviço. O cliente revisa e envia a mensagem no WhatsApp.
- Pedir bairro, marca, modelo e motivo para manutenção. Para locação, propor equipamento e período. Para peças, propor componente, marca e modelo.
- Aplicar a paleta aprovada, com `#F05A28` nos destaques e `#0B0C0E`, `#17191D` e `#34383F` como base. Garantir contraste legível e foco visível, bem como boa utilização de espaço disponível.
- Usar o logo fornecido no cabeçalho e no rodapé, a imagem da empilhadeira na abertura e a imagem de serviços na seção de manutenção. Criar composição e textos próprios.

## Decisões de teste

- Validar pelo navegador na página renderizada. Essa é a interface proposta para cobrir o conteúdo, a navegação e a geração dos links comerciais sem depender da estrutura interna dos componentes.
- Verificar em larguras de celular e desktop que as seções aparecem na ordem aprovada, que os textos e botões permanecem legíveis e que não há rolagem horizontal.
- Verificar a navegação por teclado, o foco visível nos links comerciais e o carregamento das imagens fornecidas.
- Inspecionar os três links de WhatsApp. Todos devem apontar para o número internacional aprovado e conter, depois de decodificada, a mensagem do serviço associado. O teste termina antes do envio.
- Conferir na página o município atendido, os tipos de equipamento e a ausência de promessa de atendimento a toda marca ou de prazo fixo.
- O projeto ainda contém apenas documentação de domínio. Não há aplicação nem testes anteriores para reutilizar.

## Fora de escopo

- Formulário de contato, CRM e tratamento de solicitações dentro do site.
- Catálogo de peças, estoque, disponibilidade de locação em tempo real e contratação online.
- Publicação e configuração de domínio ou hospedagem.

## Observações

- O glossário do projeto registra o vocabulário aprovado. A pasta de materiais fornecida contém `logo.jpeg`, `empilhadeira_ltb_eng.jpg` e `ltb_serviços.jpg`.
- Os campos sugeridos para as mensagens de locação e peças, assim como a validação pelo navegador, são propostas desta spec.
- A Nordlift foi usada como referência comercial. [Site de referência](https://nordliftempilhadeiras.com.br/)
