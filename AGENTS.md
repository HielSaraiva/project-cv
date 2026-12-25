# Trabalho dos agentes

## Objetivo e limites

Construir o portfólio documental de Hiel Saraiva seguindo o briefing confirmado: ilustração 2D própria, exploração pela rolagem, português e inglês e interações disponíveis também no celular com efeitos reduzidos.

Preserve os capítulos acordados. O briefing prevalece sobre cotas de seções, templates e escolhas padrão de qualquer skill. Não acrescente formulário, API, banco, login, domínio próprio ou conexão a serviços de produção dos projetos sem uma nova decisão do usuário.

Fatos, datas, autoria e resultados devem ter fonte. Não invente conteúdo para completar um layout. Marcadores são permitidos durante o desenvolvimento e devem bloquear a publicação final quando substituírem material necessário.

## Papéis e coordenação

| Papel | Área de responsabilidade |
| --- | --- |
| Backend e lógica | Contratos de conteúdo, modelagem, estados das demonstrações e validações |
| Frontend | Astro, PT/EN, ilustrações, componentes, rolagem, mídia e adaptação móvel |
| Infraestrutura | Instância dedicada OCI, rede, Docker, Nginx, HTTPS por IP e renovação |
| Validação | Revisão funcional e visual, acessibilidade, desempenho e regressões |

A coordenação define contratos, distribui arquivos e integra entregas. Cada agente trabalha em branch/worktree própria ou em arquivos explicitamente exclusivos. Não altere arquivos de outro responsável sem alinhar a mudança. Não compartilhe o índice Git entre agentes que estão fazendo commits ao mesmo tempo.

O agente de infraestrutura controla sozinho as sessões SSH e do navegador da OCI enquanto atua. Não execute ações concorrentes nessas mesmas sessões.

## Skills de frontend

- `design-taste-frontend`: direção de arte e identidade ligada à trajetória.
- `frontend-design`: composição, tipografia, implementação e crítica da interface.
- `impeccable`: crítica, auditoria e acabamento conforme o playbook aplicável.

Leia as instruções da skill instalada antes de usá-la. Preserve a stack e o briefing. No capítulo piloto, registre decisões visuais e verifique o resultado renderizado em desktop e celular antes de expandir. Não ative hooks ou instale ferramentas como efeito colateral de uma edição de interface.

HyperFrames só se aplica quando houver edição dos vídeos pessoais, com acesso aos arquivos e leitura da skill. Música original deve ser gerada pelo Sound; não componha ou sintetize trilha por código. Não baixe trilhas oficiais externas para o portfólio.

## Git e integração

Siga [docs/gitflow.md](docs/gitflow.md). Agentes podem criar commits dentro da tarefa atribuída, usando a identidade Git realmente configurada. Nunca invente autoria, assinatura ou coautoria.

Antes de um commit, confira `git status` e o diff dos arquivos que serão incluídos. Adicione caminhos explícitos; evite incluir alterações de outro agente. Use commits pequenos e Conventional Commits, em português ou inglês conforme o contexto.

Resolva conflitos entendendo as intenções de ambos os lados. Não escolha automaticamente uma versão inteira. Preserve o trabalho válido, execute as verificações afetadas e registre o resultado no PR. Na dúvida sobre uma decisão de produto, consulte a coordenação.

Não reescreva histórico compartilhado, force push, crie tags de produção ou faça publicação fora do fluxo acordado. Tags de release só são criadas após os critérios e requisitos operacionais de produção estarem atendidos.

## Verificação e conclusão

Implemente primeiro a base e o piloto ChronoAir. Verifique estados das demonstrações, idioma, mídia e caminhos críticos com testes úteis, evitando testes que apenas espelham a implementação.

As três demonstrações precisam funcionar com mouse, toque e teclado. Preserve rolagem nativa, foco ao fechar detalhes, leitura sem animações e preferência de movimento reduzido. A trilha inicia por padrão quando o navegador permite, respeita a escolha de desligar e pausa ao iniciar vídeos com som.

O validador relata evidências, severidade e reprodução dos problemas. Corrija e reteste os fluxos afetados. Só considere um marco concluído quando os critérios acordados passarem e não houver defeitos críticos ou graves conhecidos. Não descreva testes não executados como aprovados.

## Credenciais e infraestrutura

Nunca versione `.env`, chaves SSH/TLS, credenciais OCI, tokens ou valores de Secrets. Use exemplos apenas com nomes e valores fictícios. Não imprima segredos em logs ou no chat.

Configuração privada de acesso fica no GitHub e no servidor. Use variáveis como `VPS_HOST` para o destino; não faça descoberta ou mudança de infraestrutura fora da instância dedicada. Preserve acesso administrativo e confira renovação de certificado e retorno de release antes da publicação final.
