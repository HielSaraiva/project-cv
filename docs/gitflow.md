# GitFlow e publicação

## Branches

| Branch | Uso | Integração |
| --- | --- | --- |
| `main` | Histórico de versões de produção | Recebe PR de `release/*` ou `hotfix/*` |
| `develop` | Integração do próximo marco | Recebe PR de `feature/*` e correções de integração |
| `feature/<tema>` | Uma entrega com escopo definido | Parte de `develop`, volta para `develop` |
| `release/<versao>` | Estabilização de uma versão | Parte de `develop`, volta para `main` e `develop` |
| `hotfix/<tema>` | Correção urgente de produção | Parte de `main`, volta para `main` e `develop` |

Exemplos de nomes: `feature/chronoair-pilot`, `feature/bilingual-navigation`, `release/0.1.0`, `hotfix/media-controls`.

PRs devem resumir o comportamento entregue, as verificações executadas e pendências relevantes. Faça a integração somente quando a branch estiver atualizada e as verificações aplicáveis passarem.

## Commits

O histórico do usuário combina Conventional Commits em português e inglês. Adote a forma abaixo para novas alterações:

```text
tipo(escopo opcional): descrição curta
```

Tipos usuais: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `build`, `ci`, `chore`.

```text
feat(chronoair): adiciona demonstração do percurso dos comandos
fix(i18n): preserva o capítulo ao alternar o idioma
test(simulation): verifica reinício e transições da doação
ci: prepara publicação de releases na VPS
docs: documenta o fluxo de contribuição dos agentes
```

Um commit deve representar uma mudança coerente e verificável. Cada agente pode criar commits dentro de sua área, usando a identidade configurada, sem acrescentar autoria artificial. Não versionar materiais pessoais antes da revisão nem credenciais de nenhuma forma.

## Trabalho paralelo e conflitos

1. A coordenação define responsável, área de arquivos e contrato da entrega.
2. Cada agente usa sua própria branch/worktree ou área exclusiva.
3. Antes de integrar, confira diferenças e dependências entre as entregas.
4. Em conflitos, leia os trechos de ambos os lados e preserve a intenção correta de cada mudança.
5. Execute as verificações afetadas após a resolução e registre o resultado no PR.

Não use resolução automática por `ours` ou `theirs` para descartar um conjunto inteiro de alterações sem análise. Não reescreva commits compartilhados para esconder conflitos.

## Release para produção

O fluxo é **feature → PR para develop → release → PR para main → tag de versão → publicação**.

Um commit comum na `main` deve ser validado; a publicação de produção é solicitada pela tag `vX.Y.Z` no commit aprovado da `main`. A tag deve ser anotada, por exemplo `v0.1.0`, e apontar exatamente para o commit atual da `main`. Não crie tags para commits de feature ou PR ainda não integrados.

A automação deve verificar que a tag anotada aponta exatamente para o topo da `main`, executar o build e as verificações e publicar somente o artefato correspondente à revisão identificada. O destino usa a instância dedicada, com Nginx e HTTPS em `hiel.dev`, mantendo acesso HTTPS pelo IP público.

Antes da primeira release, é necessário ter:

- Aplicação implementada e compilável, com lockfile de dependências versionado.
- Verificações funcionais e visuais concluídas, incluindo PT/EN, celular e movimento reduzido.
- Fotos, vídeos, currículo e contato final revisados; trilha recuperada e validada.
- VPS preparada, acesso de deploy configurado e certificado com renovação testada.
- Secrets e variáveis exigidos pelo workflow configurados no GitHub.
- Procedimento de retorno à release anterior conferido.

Não crie a primeira tag de produção enquanto esses requisitos estiverem pendentes. O bootstrap do repositório não é uma versão publicável do portfólio.

## Configuração do GitHub Actions

| Tipo | Nome | Conteúdo |
| --- | --- | --- |
| Variable | `VPS_HOST` | IP público da instância dedicada |
| Variable | `DEPLOY_ROOT` | Diretório de releases; padrão `/projects/project-cv` |
| Secret | `VPS_USER` | Usuário de deploy sem privilégios administrativos |
| Secret | `VPS_SSH_KEY` | Chave privada dedicada ao deploy |
| Secret | `VPS_SSH_KNOWN_HOSTS` | Chave pública do host SSH previamente verificada |

O workflow não deve aceitar uma chave de host descoberta sem verificação durante o deploy. O acesso e os diretórios precisam ser provisionados antes da primeira release. Não colocar valores reais de credenciais neste documento.

As releases exigem `npm ci`, `npm run check`, `npm test` e `npm run build`. Enquanto a aplicação não existir, a CI de bootstrap verifica os scripts de shell e informa a ausência do aplicativo; uma release continua bloqueada.

## Falhas e retorno

Se uma verificação falhar, corrija na branch apropriada e repita os testes afetados antes da integração. Não anuncie publicação concluída apenas porque um workflow foi iniciado.

Em falha operacional, use o procedimento documentado pela infraestrutura para voltar ao artefato anterior. Preserve logs suficientes para diagnóstico sem dados sensíveis. Não mova silenciosamente uma tag já publicada para outro commit; faça a correção com nova versão.
