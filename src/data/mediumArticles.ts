export type ArticleCategory = 'AWS & Serverless' | 'DevOps & IaC' | 'Segurança & Observabilidade';

export interface MediumArticle {
  id: number;
  title: string;
  category: ArticleCategory;
  readTime: string;
  date: string;
  featured: boolean;
  mediumUrl: string;
  excerpt: string;
  tags: string[];
  content: string;
}

export const MEDIUM_ARTICLES: MediumArticle[] = [
  {
    "id": 1,
    "title": "Do Zero ao Deploy: Construindo Meu Primeiro Laboratório de Infraestrutura como Código com Vagrant e CentOS",
    "category": "DevOps & IaC",
    "readTime": "3 min de leitura",
    "date": "2026-01-03",
    "featured": true,
    "mediumUrl": "https://medium.com/@vinisanths/do-zero-ao-deploy-construindo-meu-primeiro-laborat%C3%B3rio-de-infraestrutura-como-c%C3%B3digo-com-vagrant-4719a8848b56",
    "excerpt": "Quem nunca passou horas configurando um ambiente de desenvolvimento local, instalando dependências, ajustando redes, apenas para ouvir o temido “mas na minha máquina funciona”?",
    "tags": [
      "iac",
      "devops",
      "vagrant",
      "ubuntu",
      "cloud-computing"
    ],
    "content": "### A Dor da Configuração Manual\n\nQuem nunca passou horas configurando um ambiente de desenvolvimento local, instalando dependências, ajustando redes, apenas para ouvir o temido “mas na minha máquina funciona”?\n\nNo início da minha jornada em tecnologia, eu via a infraestrutura como um bicho de sete cabeças. Subir uma máquina virtual (VM) significava cliques intermináveis em interfaces gráficas, ISOs pesadas e configurações que eu raramente conseguia replicar com exatidão depois.\n\nDecidi que era hora de mudar isso. Precisava entender como os profissionais gerenciam servidores: não com cliques, mas com código. Este artigo documenta minha experiência criando um laboratório de servidor web reprodutível usando Vagrant e VirtualBox.\n\n### O Arsenal: Escolhendo as Ferramentas\n\nPara este laboratório, o objetivo era simular um ambiente corporativo real, mas rodando localmente no meu notebook. As escolhas foram:\n\n- VirtualBox: O hipervisor que vai rodar a VM “por baixo dos panos”. Gratuito e robusto.\n\n- Vagrant: A estrela do show. É a ferramenta de IaC (Infrastructure as Code) que orquestra o VirtualBox. Ele nos permite definir a máquina desejada em um único arquivo de texto (Vagrantfile).\n\n- CentOS Stream 9: A “box” (sistema operacional) escolhida. Por ser a versão upstream do Red Hat Enterprise Linux (RHEL), é uma escolha excelente para quem busca familiaridade com ambientes de produção reais.\n\n### Mão na Massa: A Construção do Ambiente\n\nO processo começou com um simples vagrant init no terminal, mas a mágica aconteceu na personalização do Vagrantfile .\n\n- Definindo a Rede (Networking) Um servidor precisa ser acessível. Em vez de depender de IPs dinâmicos que mudam a cada reinicialização, configurei uma rede privada com um IP estático (192.168.56.22). Isso garante que eu sempre saiba onde encontrar meu servidor no navegador do host.\n\n- Ajustando os Recursos Para garantir que a VM não “engasgasse” o meu sistema principal, mas ainda tivesse fôlego para rodar o servidor web, defini a memória RAM explicitamente para 1024MB no arquivo de configuração.\n\n- O Momento da Verdade Com o arquivo configurado, o comando vagrant up foi executado. É fascinante assistir ao terminal enquanto o Vagrant baixa a imagem do CentOS, inicia a máquina no VirtualBox, configura as interfaces de rede e libera o acesso SSH, tudo sem eu tocar no mouse.\n\n### O Servidor Web: De Texto Simples a um Site Completo\n\nCom a máquina rodando, acessei via SSH e instalei o Apache HTTP Server (httpd), o cavalo de batalha da web.\n\nO primeiro teste foi modesto. Criei um arquivo index.html com uma única frase: “Esta é a primeira configuração…”. Ao acessar o IP 192.168.56.22 no navegador, lá estava a frase. Sucesso! O servidor estava vivo.\n\nMas eu queria mais. Queria simular um deploy real.\n\nSubstituí o arquivo de texto simples por um template HTML5/CSS completo chamado “ Winter Moments ”. Após reiniciar o serviço httpd para garantir que as mudanças fossem aplicadas, atualizei o navegador.\n\nA transformação foi visualmente gratificante. O que antes era uma tela branca com texto preto se tornou um site moderno e estruturado, tudo servido pela pequena VM CentOS que eu acabara de criar via código.\n\n### Conclusão e Próximos Passos\n\nEste laboratório foi mais do que apenas subir um site. Foi sobre entender o poder da reprodutibilidade. Se eu apagar essa máquina hoje (vagrant destroy) e rodar o comando de subida amanhã, terei exatamente o mesmo ambiente base em minutos.\n\nEste é o fundamento do DevOps. O próximo passo? Automatizar a instalação do Apache e o deploy do template “Winter Moments” usando uma ferramenta de gerenciamento de configuração como o Ansible, eliminando a necessidade de entrar na máquina via SSH.\n\nA jornada continua!"
  },
  {
    "id": 2,
    "title": "Jornada Serverless: Cancelamentos, Alterações e a Arquitetura Completa na AWS",
    "category": "AWS & Serverless",
    "readTime": "4 min de leitura",
    "date": "2025-07-18",
    "featured": true,
    "mediumUrl": "https://medium.com/@vinisanths/jornada-serverless-cancelamentos-altera%C3%A7%C3%B5es-e-a-arquitetura-completa-na-aws-caecf469caab",
    "excerpt": "A conclusão da nossa Semana do Desenvolvedor, onde adicionamos funcionalidades do mundo real e testamos a resiliência da nossa arquitetura de ponta a ponta.",
    "tags": [
      "escola-da-nuvem",
      "amazon-web-services",
      "cloud-computing",
      "aws-lambda",
      "aws"
    ],
    "content": "A conclusão da nossa Semana do Desenvolvedor, onde adicionamos funcionalidades do mundo real e testamos a resiliência da nossa arquitetura de ponta a ponta.\n\nBem-vindos ao capítulo final da nossa série de artigos sobre a Semana do Desenvolvedor da Escola da Nuvem! Depois de uma jornada intensa construindo os fluxos de ingestão de pedidos via API e S3, e o processamento central com persistência, chegamos ao dia de adicionar as funcionalidades que transformam nosso projeto em uma solução mais próxima da realidade e, acima de tudo, mais resiliente.\n\nSe você perdeu as etapas anteriores, pode conferir os artigos sobre o Dia 1 , Dia 2 e Dia 3 .\n\nNo artigo de hoje, vamos explorar como expandimos nossa arquitetura para gerenciar todo o ciclo de vida de um pedido e como garantimos que nosso sistema saiba lidar com falhas inesperadas.\n\n### Expandindo o Ciclo de Vida do Pedido: Cancelamento e Alteração\n\nUm sistema de e-commerce real precisa lidar com mais do que apenas a criação de pedidos. Clientes podem querer cancelar uma compra ou alterar itens. Nossa arquitetura orientada a eventos é perfeitamente adequada para adicionar essas funcionalidades de forma limpa e desacoplada.\n\nO padrão que estabelecemos nos dias anteriores foi a chave para o sucesso aqui:\n\n- Disparo do Evento: Simulamos o envio de novos tipos de eventos para o nosso barramento no Amazon EventBridge. Para isso, usamos uma nova origem (source) lógica, lab.aula4.operacoes, e dois novos tipos de detalhe (detail-type): “Cancelar Pedido” e “Alterar Pedido”.\n\n- Roteamento Inteligente com Regras: Criamos duas novas regras no EventBridge. Cada regra foi configurada com um padrão para capturar um evento específico e direcioná-lo para o seu próprio destino.\n\n- Filas Dedicadas no SQS: Cada regra encaminha o evento para uma fila Amazon SQS dedicada: cancela-pedido-queue ou altera-pedido-queue. Isso isola as operações, garantindo que um grande volume de alterações não atrase o processamento de cancelamentos, por exemplo.\n\n- Lógica de Negócio em Lambdas Específicas: Cada fila aciona uma nova função AWS Lambda (cancela-pedido-lambda e altera-pedido-lambda ). Essas funções contêm a lógica específica para interagir com nossa tabela principal no Amazon DynamoDB, atualizando o status do pedido para CANCELADO ou modificando a lista de itens e o status para ALTERADO .\n\n```\n// Exemplo do padrão de evento para capturar um cancelamento{  \"source\": [\"lab.aula4.operacoes\"],  \"detail-type\": [\"Cancelar Pedido\"]}\n```\n\n### A Prova de Fogo: Resiliência com Dead Letter Queues (DLQs)\n\nUma arquitetura distribuída é poderosa, mas o que acontece quando algo dá errado? Uma função Lambda pode falhar por um erro no código, falta de permissão ou um evento malformado. Se não tratarmos isso, a mensagem pode ficar presa em um ciclo de tentativas, consumindo recursos e nunca sendo processada.\n\nÉ aqui que as Dead Letter Queues (DLQs) brilham. Durante todo o projeto, configuramos uma DLQ para cada uma de nossas filas SQS. No Dia 4, colocamos isso à prova.\n\nO teste foi simples e eficaz:\n\n1. Forçamos um Erro: Editamos o código da nossa Lambda de processamento principal (processa-pedidos-lambda-seu-nome) e adicionamos uma linha para gerar um erro propositalmente (raise ValueError(“Teste Forçado para DLQ!”)).\n\n2. Disparamos o Fluxo: Enviamos um novo pedido normalmente via API.\n\n3. Observamos a Magia Acontecer: A Lambda tentou processar a mensagem, falhou, e o SQS a colocou de volta na fila. Após 3 tentativas falhas (o maxReceiveCount que configuramos), o SQS automaticamente moveu a mensagem “venenosa” para a DLQ pedidos-pendentes-dlq-seu-nome.\n\nEste mecanismo é crucial para a resiliência. Ele impede que uma falha pontual paralise o sistema e nos dá, como desenvolvedores, um local seguro para analisar as mensagens que falharam, depurar o problema e, se necessário, reprocessá-las.\n\n### A Jornada Completa: Nossa Arquitetura Final\n\nAo longo destes quatro dias, saímos do zero e construímos, peça por peça, uma arquitetura serverless completa, funcional e resiliente.\n\nComeçamos com a ingestão de dados via API Gateway e S3 . Usamos SQS (FIFO e Standard) para desacoplar nossos sistemas. Orquestramos tudo com AWS Lambda e criamos um sistema nervoso central com A mazon EventBridge e SNS . Por fim, persistimos nossos dados no Amazon DynamoDB e garantimos a governança com IAM e CloudWatch .\n\nEste projeto foi uma demonstração prática do poder da computação em nuvem e da arquitetura orientada a eventos.\n\n### Agradecimentos e Próximos Passos\n\nEsta jornada de aprendizado intenso não teria sido possível sem a excelente didática e o suporte do nosso professor, José Almino Junior . Muito obrigado por compartilhar seu conhecimento e nos guiar em cada etapa deste projeto incrível!\n\nO conhecimento que consolidamos aqui é uma base sólida para continuar explorando o vasto universo da AWS. Agora é hora de continuar aprendendo, experimentando e construindo coisas incríveis.\n\nObrigado por acompanhar esta série!"
  },
  {
    "id": 3,
    "title": "Jornada Serverless Dia 3: Fechando o Ciclo com EventBridge e DynamoDB",
    "category": "AWS & Serverless",
    "readTime": "2 min de leitura",
    "date": "2025-07-17",
    "featured": false,
    "mediumUrl": "https://medium.com/@vinisanths/jornada-serverless-dia-3-fechando-o-ciclo-com-eventbridge-e-dynamodb-94ce39296afc",
    "excerpt": "Chegando ao clímax da nossa jornada na Semana do Desenvolvedor AWS da Escola da Nuvem! Após construir os canais de entrada de pedidos via API (Dia 1) e arquivos S3 (Dia 2), o Dia 3 foi dedicado a responder à pergunta...",
    "tags": [
      "amazon-web-services",
      "escola-da-nuvem",
      "cloud-computing",
      "desenvolvimento",
      "aws"
    ],
    "content": "Chegando ao clímax da nossa jornada na Semana do Desenvolvedor AWS da Escola da Nuvem! Após construir os canais de entrada de pedidos via API (Dia 1) e arquivos S3 (Dia 2), o Dia 3 foi dedicado a responder à pergunta fundamental: o que acontece depois que um pedido é validado?\n\nHoje, construímos o coração do nosso sistema: o fluxo de processamento central e persistência.\n\n### O Problema: Unificar e Processar\n\nCom pedidos validados chegando de múltiplas fontes e sendo anunciados como eventos no Amazon EventBridge, precisávamos de um mecanismo para:\n\n- Capturar esses eventos de forma confiável.\n\n- Processar a lógica de negócio associada a cada pedido.\n\n- Armazenar o resultado final de forma duradoura.\n\n### A Solução: Uma Arquitetura Orientada a Eventos\n\nPara resolver isso, implementamos um pipeline elegante e desacoplado:\n\n1. A Escuta Ativa (Amazon EventBridge Rule): Criamos uma regra específica em nosso barramento de eventos. Essa regra utiliza um “event pattern” para filtrar e capturar apenas os eventos que nos interessam: aqueles com source igual a lab.aula1.pedidos.validacao e detail-type igual a NovoPedidoValidado.\n\n2. O Buffer de Processamento (Amazon SQS): Cada evento capturado pela regra é enviado como uma mensagem para uma nova fila SQS. Isso serve como um buffer, garantindo que, mesmo que nossa lógica de processamento falhe ou fique indisponível, os pedidos validados não sejam perdidos.\n\n3. A Lógica de Negócio (AWS Lambda): Uma nova função Lambda, acionada pela fila SQS, consome cada mensagem. Dentro desta função, simulamos o “processamento real” do pedido (como verificar estoque ou calcular frete) e, em seguida, preparamos os dados para o armazenamento final.\n\n4. A Persistência Final (Amazon DynamoDB): O último passo é persistir o pedido processado em uma nova tabela principal no DynamoDB. Usamos o pedidoId como chave de partição e armazenamos detalhes como o status (PEDIDO_PROCESSADO) e a origem do pedido (API ou S3_FILE).\n\n### Concluindo a Jornada\n\nCom o fim do Dia 3, nosso sistema agora executa o fluxo completo: recebe um pedido de qualquer fonte, valida-o, dispara um evento, reage a esse evento, processa o pedido e o armazena com segurança. É a demonstração prática do poder de uma arquitetura serverless e orientada a eventos na AWS."
  },
  {
    "id": 4,
    "title": "Jornada Serverless Dia 2: Unificando Fontes de Dados com S3, DynamoDB e SNS",
    "category": "AWS & Serverless",
    "readTime": "2 min de leitura",
    "date": "2025-07-16",
    "featured": false,
    "mediumUrl": "https://medium.com/@vinisanths/jornada-serverless-dia-2-unificando-fontes-de-dados-com-s3-dynamodb-e-sns-f681984c1758",
    "excerpt": "Bem-vindos ao segundo capítulo da nossa jornada na Semana do Desenvolvedor AWS da Escola da Nuvem! No Dia 1, construímos uma fundação sólida para a ingestão de pedidos via API. Hoje, o desafio foi maior: como...",
    "tags": [
      "aws",
      "aws-lambda",
      "amazon-web-services",
      "escola-da-nuvem",
      "cloud-computing"
    ],
    "content": "Bem-vindos ao segundo capítulo da nossa jornada na Semana do Desenvolvedor AWS da Escola da Nuvem! No Dia 1, construímos uma fundação sólida para a ingestão de pedidos via API. Hoje, o desafio foi maior: como expandir nosso sistema para aceitar pedidos de uma fonte completamente diferente — arquivos em lote — e integrar tudo de forma coesa?\n\n### O Novo Desafio: Processamento de Arquivos em Lote\n\nMuitos sistemas precisam lidar com dados que não chegam em tempo real, mas sim em arquivos, como relatórios de parceiros ou exportações de outros sistemas. Nosso objetivo no Dia 2 foi criar um pipeline para processar arquivos JSON de pedidos enviados para um bucket S3.\n\n### A Arquitetura do Dia 2: Mais Peças, Mais Inteligência\n\nPara resolver isso, adicionamos novos e poderosos serviços da AWS à nossa arquitetura:\n\n1. Gatilho no Amazon S3: Tudo começa quando um novo arquivo com o sufixo .json é carregado no nosso bucket S3. O S3 automaticamente envia uma notificação de evento para uma fila SQS.\n\n2. Desacoplamento com SQS Standard: Usamos uma fila SQS do tipo “Standard” para receber essas notificações. Ela atua como um buffer, garantindo que nenhum evento de criação de arquivo seja perdido antes que nossa lógica de processamento possa atuar.\n\n3. A Orquestração com AWS Lambda: Uma nova função Lambda é o cérebro desta operação. Ela é acionada pelas mensagens na fila SQS e executa uma série de tarefas críticas:\n\n- Faz o download e a leitura do arquivo JSON a partir do S3.\n\n- Valida a estrutura e o conteúdo do arquivo.\n\n- Registra o resultado em uma tabela no Amazon DynamoDB, com o status “ARQUIVO_VALIDADO” ou “ERRO_VALIDACAO_ARQUIVO”, criando um histórico de rastreamento essencial.\n\n- Envia uma notificação via Amazon SNS caso o arquivo falhe na validação, alertando os administradores por e-mail sobre o problema.\n\n### O Ponto de Integração: A Mágica Acontece Aqui\n\nSe o arquivo for validado com sucesso, a função Lambda extrai os pedidos individuais contidos nele e os envia, um por um, para a mesma fila SQS FIFO que criamos no Dia 1 para receber os pedidos da API.\n\nEste é o ponto-chave de hoje. Conseguimos criar um ponto de convergência, unificando duas fontes de ingestão de dados completamente diferentes em um único fluxo de processamento centralizado.\n\n### Conclusão e Próximos Passos\n\nAo final do Dia 2, nosso sistema não só cresceu em funcionalidades, mas também em inteligência e resiliência.\n\nAgora, estamos prontos para a próxima etapa, mencionada ao final da aula: focar no processamento central dos pedidos que chegam ao EventBridge, não importa se sua origem foi a API ou um arquivo no S3."
  },
  {
    "id": 5,
    "title": "Jornada Serverless: O Primeiro Dia na Construção de uma Arquitetura de Processamento de Pedidos e Arquivos na AWS",
    "category": "AWS & Serverless",
    "readTime": "2 min de leitura",
    "date": "2025-07-15",
    "featured": false,
    "mediumUrl": "https://medium.com/@vinisanths/jornada-serverless-o-primeiro-dia-na-constru%C3%A7%C3%A3o-de-uma-arquitetura-de-processamento-de-pedidos-e-bf5c06e7fd16",
    "excerpt": "Estou embarcando em um projeto prático e desafiador na Semana do Desenvolvedor da Escola da Nuvem: a criação de uma arquitetura completa para processamento de pedidos e arquivos na AWS. Neste primeiro artigo de uma...",
    "tags": [
      "cloud-computing",
      "aws-lambda",
      "eventbridge",
      "aws",
      "aws-sqs"
    ],
    "content": "Olá, comunidade de desenvolvedores!\n\nEstou embarcando em um projeto prático e desafiador na Semana do Desenvolvedor da Escola da Nuvem: a criação de uma arquitetura completa para processamento de pedidos e arquivos na AWS. Neste primeiro artigo de uma série, vou detalhar a construção da nossa fundação: o fluxo de ingestão de pedidos via API, concluído no Dia 1.\n\n### A Visão do Projeto Completo\n\nAntes de mergulhar no trabalho de hoje, é importante entender o objetivo final. Ao longo desta semana, vamos desenvolver um sistema capaz de receber dados de múltiplas fontes. A jornada começa com a ingestão de pedidos via API, mas evoluirá para incluir o processamento de arquivos enviados para o S3, criando um ecossistema de dados coeso e reativo.\n\nDia 1: Construindo a Porta de Entrada de Pedidos\n\nO objetivo de hoje era claro: criar um mecanismo confiável e escalável para receber pedidos, validá-los e notificar o restante do sistema. Para isso, construímos um pipeline serverless com peças cuidadosamente escolhidas:\n\n- O Ponto de Entrada (Amazon API Gateway): A jornada de um pedido começa em um endpoint REST criado no API Gateway. Ele atua como nossa porta de entrada, recebendo os dados com segurança e acionando o próximo passo.\n\n- Validação e Enfileiramento (AWS Lambda + Amazon SQS FIFO): Assim que a API recebe uma chamada, uma função Lambda de pré-validação é invocada. Sua missão é realizar uma verificação inicial e, se os dados forem válidos, enviar o pedido para uma fila SQS FIFO. A escolha do tipo “FIFO” é crucial aqui, pois garante que os pedidos sejam processados estritamente na ordem em que foram recebidos, além de desacoplar nossa API da lógica de processamento mais pesada.\n\n- Processamento Final e Notificação (AWS Lambda + Amazon EventBridge): Do outro lado da fila, uma segunda função Lambda aguarda. Ela consome as mensagens, realiza uma validação mais detalhada e, em caso de sucesso, publica um evento customizado (como PedidoValidado) em um barramento no Amazon EventBridge.\n\n### Conclusão do Dia 1 e Próximos Passos\n\nAo final deste primeiro laboratório, temos um fluxo de ingestão de pedidos totalmente funcional e resiliente. A base do nosso ecossistema está pronta.\n\nO próximo passo nesta jornada é expandir as capacidades do nosso sistema. Na próxima aula, vamos nos concentrar na ingestão de arquivos via S3, adicionando outra importante fonte de dados à nossa arquitetura. Fique ligado para o próximo capítulo!"
  },
  {
    "id": 6,
    "title": "Desvendando o AWS STS: Um Breve Guia para Credenciais Temporárias e Seguras na Nuvem",
    "category": "Segurança & Observabilidade",
    "readTime": "2 min de leitura",
    "date": "2025-07-11",
    "featured": true,
    "mediumUrl": "https://medium.com/@vinisanths/desvendando-o-aws-sts-um-breve-guia-para-credenciais-tempor%C3%A1rias-e-seguras-na-nuvem-5479a00fb66e",
    "excerpt": "No mundo da computação em nuvem, gerenciar o acesso a recursos de forma segura é mais do que uma boa prática — é uma necessidade. Credenciais de acesso de longa duração são um dos maiores vetores de risco. E se...",
    "tags": [
      "amazon",
      "amazon-web-services",
      "sts-token",
      "iam-roles",
      "aws"
    ],
    "content": "No mundo da computação em nuvem, gerenciar o acesso a recursos de forma segura é mais do que uma boa prática — é uma necessidade. Credenciais de acesso de longa duração são um dos maiores vetores de risco. E se pudéssemos conceder acesso por apenas alguns minutos ou horas? É exatamente isso que o AWS Security Token Service (STS) nos permite fazer.\n\nNeste artigo, vamos mergulhar em um laboratório prático que demonstra como dominar o uso de credenciais temporárias na AWS.\n\n### O Cenário: Acesso Restrito e Temporário\n\nO desafio é simples: permitir que um usuário realize tarefas específicas no S3, sem dar a ele acesso a outros serviços, como o Lambda. Para isso, não entregamos uma chave de acesso permanente, mas sim a capacidade de “assumir uma identidade” (ou role) temporária com as permissões exatas de que ele precisa.\n\nPasso a Passo da Segurança na Prática\n\nO laboratório nos guiou por um processo completo e revelador:\n\n1. Criação da IAM Role: Primeiro, criamos uma role no IAM com a política de permissão AmazonS3FullAccess. O ponto-chave aqui foi definir a “Política de Confiança”, especificando exatamente qual usuário IAM teria a permissão de assumir essa role.\n\n2. Assumindo a Role via Console e CLI: Exploramos como assumir essa identidade tanto pela interface visual da AWS, onde o console muda de cor para sinalizar o acesso temporário, quanto pela linha de comando (CLI) usando um script em Python.\n\n3. Geração das Credenciais com Python e Boto3: Com um script, utilizamos o STS para solicitar as credenciais temporárias (Access Key, Secret Key e Session Token). Um detalhe interessante foi o teste de duração: ao solicitar um token com validade maior que a permitida pela role (padrão de 1 hora), o STS corretamente negou o pedido, mostrando os controles em ação.\n\n### A Prova Final: Testando os Limites\n\nCom as credenciais temporárias configuradas na AWS CLI, o acesso aos buckets S3 funcionou perfeitamente. No entanto, ao tentar listar funções do Lambda, recebemos um “Acesso Negado”. Essa é a beleza do STS: o acesso é explicitamente limitado ao que a role permite.\n\nDominar o AWS STS não é apenas sobre adicionar uma nova ferramenta ao seu repertório. É sobre adotar uma mentalidade de segurança proativa, onde o acesso é um privilégio temporário, e não um estado permanente."
  },
  {
    "id": 7,
    "title": "O Efeito Dominó Inteligente: Como a Arquitetura Fan-Out na AWS Transforma o Processamento de Pedidos",
    "category": "AWS & Serverless",
    "readTime": "3 min de leitura",
    "date": "2025-07-10",
    "featured": true,
    "mediumUrl": "https://medium.com/@vinisanths/o-efeito-domin%C3%B3-inteligente-como-a-arquitetura-fan-out-na-aws-transforma-o-processamento-de-ed04096cafbe",
    "excerpt": "Um cliente clica em “Comprar”. Para ele, é um ato simples. Mas, nos bastidores, uma complexa sinfonia de processos é iniciada. Como garantir que o estoque seja atualizado, o pagamento processado, o e-mail de...",
    "tags": [
      "sqs",
      "sns",
      "aws",
      "lambda",
      "amazon-web-services"
    ],
    "content": "Um cliente clica em “Comprar”. Para ele, é um ato simples. Mas, nos bastidores, uma complexa sinfonia de processos é iniciada. Como garantir que o estoque seja atualizado, o pagamento processado, o e-mail de confirmação enviado e uma verificação de fraude realizada — tudo isso de forma rápida, paralela e à prova de falhas?\n\nA resposta não está em um sistema monolítico e sobrecarregado, mas em uma arquitetura distribuída e inteligente. Bem-vindo ao padrão Fan-Out.\n\nNeste artigo, vamos mergulhar em um laboratório prático que construí para simular o fluxo de pedidos de um e-commerce usando o poder dos serviços da AWS.\n\nO Coração da Operação: SNS para Distribuir No centro de nossa arquitetura, temos o Amazon SNS (Simple Notification Service). Quando um novo pedido é criado, publicamos uma única mensagem em um tópico SNS. Este tópico atua como um distribuidor central, enviando a mensagem para todos os seus “assinantes” instantaneamente. É aqui que o “fan-out” (espalhamento) acontece.\n\nOs Trabalhadores Especializados: Lambdas e Filtros Nem todo processo precisa de toda a informação. É aqui que a mágica dos filtros de assinatura do SNS entra em jogo. Criei várias funções AWS Lambda, cada uma responsável por uma tarefa específica:\n\n- Atualização de Inventário: Uma Lambda que só “ouve” eventos de OrderPlaced.\n\n- Processamento de Pagamento: Outra Lambda que é acionada por OrderPlaced, mas apenas se o tipo de pagamento for CreditCard ou Boleto.\n\n- Notificação ao Cliente: Uma terceira que espera por eventos como OrderConfirmed ou OrderShipped.\n\nEssa filtragem garante que cada função só execute quando for estritamente necessário, economizando recursos e otimizando o fluxo.\n\nA Rede de Segurança: SQS para Resiliência e Análises Complexas E se uma tarefa for mais demorada, como uma análise de fraude detalhada para pedidos de alto valor?. Bloquear todo o processo seria ineficiente.\n\nPara isso, integramos o Amazon SQS (Simple Queue Service). Uma das “ramificações” do nosso fan-out não vai para uma Lambda diretamente, mas para uma fila SQS. Usamos um filtro para que apenas pedidos acima de um certo valor (ex: 500) sejam enfileirados para a análise de fraude.\n\nUma Lambda dedicada consome dessa fila em seu próprio ritmo, garantindo que o fluxo principal não seja afetado. E se algo der errado? O SQS, configurado com uma Dead-Letter Queue (DLQ), guarda a mensagem com falha para análise posterior, evitando a perda de dados.\n\nConclusão: Construindo para o Futuro Ao final, o que construímos foi mais do que um simples fluxo de trabalho. Criamos um sistema orientado a eventos que é:\n\n- Desacoplado: Cada serviço é independente.\n\n- Resiliente: Falhas em um componente não derrubam todo o sistema.\n\n- Escalável: Cada parte pode escalar de forma independente para atender à demanda.\n\n- Observável: Com o CloudWatch, temos uma visão clara de todo o processo.\n\nEssa é a beleza da arquitetura de nuvem moderna. Ela nos permite construir sistemas complexos a partir de peças simples e gerenciáveis, prontos para crescer e evoluir.\n\nGostou do conteúdo? Siga nosso blog para mais tutoriais e insights sobre arquitetura de nuvem e AWS!"
  },
  {
    "id": 8,
    "title": "Descomplicando a Nuvem: Seu Guia Prático para Deploy com AWS Elastic Beanstalk",
    "category": "AWS & Serverless",
    "readTime": "3 min de leitura",
    "date": "2025-07-08",
    "featured": false,
    "mediumUrl": "https://medium.com/@vinisanths/descomplicando-a-nuvem-seu-guia-pr%C3%A1tico-para-deploy-com-aws-elastic-beanstalk-dc22ab82b45a",
    "excerpt": "Para desenvolvedores e engenheiros de DevOps, a promessa da nuvem é agilidade. No entanto, a realidade muitas vezes envolve uma teia complexa de configurações de infraestrutura antes mesmo da primeira linha de código...",
    "tags": [
      "beanstalk",
      "aws",
      "amazon",
      "nuvem",
      "cloud-computing"
    ],
    "content": "Para desenvolvedores e engenheiros de DevOps, a promessa da nuvem é agilidade. No entanto, a realidade muitas vezes envolve uma teia complexa de configurações de infraestrutura antes mesmo da primeira linha de código ser executada. E se houvesse uma maneira de automatizar quase tudo isso?\n\nBem-vindo ao mundo do AWS Elastic Beanstalk, o serviço da Amazon Web Services que atua como seu engenheiro de plataforma pessoal. Neste guia, baseado em um laboratório prático, vamos mergulhar no processo de implantação de uma aplicação web, mostrando como o Beanstalk transforma uma tarefa complexa em um processo gerenciável e simplificado.\n\nO Ponto de Partida: A Base de Tudo (IAM) Antes de qualquer recurso subir, a segurança fala mais alto. O primeiro passo em nosso laboratório foi criar uma IAM Role específica. Isso não é apenas burocracia; é a garantia de que o Elastic Beanstalk terá as permissões exatas para gerenciar recursos em seu nome — como criar instâncias EC2 e relatar métricas de saúde — sem expor sua conta a riscos desnecessários.\n\nMãos à Obra: Criando seu Primeiro Ambiente Com as permissões no lugar, a mágica acontece. Configuramos um novo ambiente para uma aplicação Node.js de exemplo. O processo é incrivelmente direto:\n\nNomear a Aplicação: Damos um nome ao nosso projeto.\n\nEscolher a Plataforma: Selecionamos Node.js, mas poderia ser Python, Java, .NET, Go, e mais.\n\nEnviar o Código: Para este guia, usamos a aplicação de exemplo da própria AWS, mas aqui você faria o upload do seu arquivo .zip.\n\nAo clicar em “Criar ambiente”, o Beanstalk entra em ação. Nos bastidores, ele utiliza o AWS CloudFormation para provisionar toda a infraestrutura necessária: instâncias EC2, grupos de segurança e, se configurado, load balancers e grupos de Auto Scaling. Em minutos, temos um link funcional para nossa aplicação.\n\nAlém do Deploy: Gerenciamento e Monitoramento Centralizado Uma vez que a aplicação está no ar, o trabalho do Beanstalk não termina. Seu painel se torna a central de comando para o ciclo de vida da aplicação:\n\nSaúde do Ambiente: Uma visão clara e em tempo real do status das suas instâncias.\n\nLogs Detalhados: Precisa depurar um problema? Solicite os logs (nginx, web, eb-engine, etc.) diretamente do console com um clique.\n\nMétricas de Desempenho: Gráficos do CloudWatch para CPU, rede e latência estão integrados, permitindo um monitoramento proativo.\n\nAtualizações Simplificadas: Configure janelas de manutenção para que o Beanstalk aplique patches e atualizações de plataforma automaticamente, mantendo seu ambiente seguro.\n\nO Poder da Abstração O AWS Elastic Beanstalk é a prova de que o gerenciamento de aplicações na nuvem não precisa ser intimidador. Ele abstrai a complexidade, permitindo que as equipes se concentrem em entregar valor através do software, não em gerenciar servidores. Ele oferece o equilíbrio perfeito entre automação e controle, tornando-se uma ferramenta essencial no arsenal de qualquer profissional de tecnologia.\n\nGostou deste mergulho no Elastic Beanstalk? Siga nosso blog para mais guias práticos e tutoriais sobre o universo da computação em nuvem!\n\nDeixe um comentário abaixo com sua experiência ou dúvidas sobre o serviço!"
  },
  {
    "id": 9,
    "title": "Do Caos à Clareza: Um Guia Prático para Dominar o Monitoramento e a Auditoria na AWS",
    "category": "Segurança & Observabilidade",
    "readTime": "3 min de leitura",
    "date": "2025-07-06",
    "featured": false,
    "mediumUrl": "https://medium.com/@vinisanths/do-caos-%C3%A0-clareza-um-guia-pr%C3%A1tico-para-dominar-o-monitoramento-e-a-auditoria-na-aws-13cbc65f6eaf",
    "excerpt": "No universo da computação em nuvem, implantar recursos é apenas o começo da jornada. A verdadeira maestria vem quando você consegue responder a duas perguntas críticas a qualquer momento: “Minha aplicação está...",
    "tags": [
      "cloudtrail",
      "ec2",
      "cloud-computing",
      "aws",
      "sns"
    ],
    "content": "No universo da computação em nuvem, implantar recursos é apenas o começo da jornada. A verdadeira maestria vem quando você consegue responder a duas perguntas críticas a qualquer momento: “Minha aplicação está performando bem?” e “Quem está fazendo o quê no meu ambiente?”.\n\nSem as respostas para essas perguntas, você está navegando às cegas. Uma alta inesperada no uso de CPU pode derrubar seu serviço, e uma alteração não autorizada nas configurações de segurança pode abrir uma brecha para ataques. É aqui que a observabilidade entra em cena, e na AWS, dois serviços são os pilares dessa prática: Amazon CloudWatch e AWS CloudTrail.\n\nRecentemente, executei um laboratório completo para colocar essas ferramentas à prova, e quero compartilhar com vocês a essência dessa experiência transformadora.\n\nVigiando a Performance com o Amazon CloudWatch Imagine ter um sentinela que observa constantemente a saúde dos seus recursos. Esse é o CloudWatch. No nosso exercício, o objetivo era claro: monitorar a utilização da CPU de uma instância EC2.\n\nO processo foi simples, mas poderoso. Criamos um alarme que seria acionado se a média de uso da CPU ultrapassasse 70% por um período de 5 minutos.\n\nE a ação? Um alerta automático enviado diretamente para o nosso e-mail através do Amazon Simple Notification Service (SNS).\n\nPara garantir que tudo funcionava, usamos uma ferramenta para estressar a CPU de propósito.\n\nCom poucos minutos, a notificação chegou. Missão cumprida. Isso é monitoramento proativo na prática.\n\nRegistrando Cada Passo com o AWS CloudTrail Se o CloudWatch é o vigia da performance, o CloudTrail é o auditor de segurança e conformidade. Ele funciona como a caixa-preta da sua conta AWS, registrando as chamadas de API feitas por usuários, roles ou outros serviços da AWS.\n\nNo laboratório, habilitamos uma Trilha (Trail) para capturar todos os eventos de gerenciamento. Configuramos para que todos esses registros — verdadeiras evidências digitais — fossem armazenados de forma segura e criptografada em um bucket S3. Com isso, ganhamos um histórico imutável de atividades, essencial para investigações de segurança, solução de problemas operacionais e auditorias de conformidade.\n\nPor que isso é Fundamental para Você? Dominar o CloudWatch e o CloudTrail não é um “extra” no currículo de um profissional de nuvem; é o alicerce. Significa que você pode:\n\n- Antecipar problemas: Agir antes que a alta de CPU impacte seus usuários.\n\n- Otimizar custos: Identificar recursos subutilizados ou superdimensionados.\n\n- Reforçar a segurança: Detectar atividades suspeitas e ter um registro detalhado para investigações.\n\n- Garantir a conformidade: Provar que as políticas de segurança estão sendo seguidas.\n\nA jornada para a excelência em nuvem é contínua, e a observabilidade é o mapa que te guia. Implementar práticas de monitoramento e auditoria como as deste laboratório é o que separa um ambiente amador de uma infraestrutura profissional, segura e resiliente.\n\nGostou deste mergulho prático na AWS? Siga nosso blog para mais guias, tutoriais e insights sobre o universo da computação em nuvem!"
  },
  {
    "id": 10,
    "title": "Do Zero ao Deploy: Construindo sua Primeira Aplicação Serverless Completa na AWS",
    "category": "AWS & Serverless",
    "readTime": "2 min de leitura",
    "date": "2025-07-06",
    "featured": false,
    "mediumUrl": "https://medium.com/@vinisanths/do-zero-ao-deploy-construindo-sua-primeira-aplica%C3%A7%C3%A3o-serverless-completa-na-aws-24f0f93e1acf",
    "excerpt": "A computação em nuvem transformou a maneira como desenvolvemos software, e a arquitetura serverless é a vanguarda dessa evolução. Mas o que significa, na prática, construir uma aplicação sem se preocupar com...",
    "tags": [
      "amazon",
      "amazon-web-services",
      "serverless",
      "aws",
      "cloud-computing"
    ],
    "content": "A computação em nuvem transformou a maneira como desenvolvemos software, e a arquitetura serverless é a vanguarda dessa evolução. Mas o que significa, na prática, construir uma aplicação sem se preocupar com servidores? E como os principais serviços da AWS se conectam para criar uma solução robusta e funcional?\n\nNeste guia, vamos desmistificar esse processo. Baseado em um laboratório prático, vamos explorar o passo a passo para construir uma aplicação web de CRUD (Create, Read, Update, Delete) do zero. Uma jornada ideal para quem deseja consolidar conhecimentos em nuvem e criar um projeto impressionante para o portfólio.\n\n### A Arquitetura: A Mágica por Trás da Aplicação\n\nAntes de mergulhar no código e nas configurações, vamos entender nossa estrutura. A beleza deste projeto está na sua simplicidade e poder. A arquitetura é a seguinte:\n\nFrontend (Interface do Usuário): Uma página web estática (HTML, CSS, JavaScript) hospedada em um Amazon S3. É a porta de entrada para o usuário interagir com os dados.\n\nAPI Gateway: Atua como o “porteiro” inteligente. Todas as solicitações do frontend (como cadastrar ou buscar um produto) são enviadas para um endpoint de API seguro criado no API Gateway.\n\nAWS Lambda: O cérebro da operação. O API Gateway aciona uma função em Python no AWS Lambda, que contém toda a lógica de negócio para criar, ler, atualizar ou deletar um item.\n\nAmazon DynamoDB: Onde os dados são guardados. A função Lambda se comunica diretamente com uma tabela NoSQL no Amazon DynamoDB para persistir as informações dos produtos.\n\nMonitoramento: Para garantir que tudo funcione perfeitamente, o Amazon CloudWatch coleta logs tanto da API Gateway quanto da função Lambda, permitindo um monitoramento completo.\n\nO Que Você Vai Aprender a Fazer Este laboratório não é apenas sobre seguir instruções; é sobre ganhar experiência prática e valiosa. Ao final, você saberá como:\n\n- Configurar permissões granulares com IAM para garantir que seus serviços se comuniquem de forma segura.\n\n- Estruturar e criar uma tabela\n\n- DynamoDB otimizada.\n\n- Desenvolver e fazer o deploy de uma função\n\n- Lambda em Python que executa operações de banco de dados.\n\n- Publicar e proteger rotas de uma\n\n- API HTTP no API Gateway.\n\n- Hospedar e tornar público um site estático no S3.\n\nValidar o funcionamento da aplicação de ponta a ponta e realizar a limpeza completa dos recursos para evitar custos.\n\nConstruir projetos completos é a melhor forma de aprender. Este laboratório oferece o caminho perfeito para transformar teoria em habilidade prática e sair com uma aplicação serverless que realmente funciona.\n\nGostou da ideia? Siga nosso blog e GitHub para mais tutoriais e guias detalhados sobre o universo da tecnologia e Cloud Computing!"
  }
];
