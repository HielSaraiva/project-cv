# Project CV

Portfólio documental de Hiel Saraiva, graduado em Engenharia de Computação pelo IFCE e Analista de Sistemas Jr. A trajetória passa pelas olimpíadas, pelo primeiro jogo em equipe, pelo ChronoAir, pela experiência profissional e pelo ReSource. [Português](https://hiel.dev/pt/) · [English](https://hiel.dev/en/)

A história avança pela rolagem, com arte original em pixel art, fotos e vídeos. O site tem temas claro e escuro e navegação bilíngue que mantém o capítulo. Os três laboratórios são simulações locais para experimentar trajetórias, mensageria e reservas de estoque.

## Desenvolvimento

Use Node.js 22.23.4 ou posterior.

```sh
npm ci
npm run dev
npm run check
npm test
npm run build
```

A prévia fica em `http://localhost:4321/pt/` e `/en/`. Astro gera o site estático em `dist/`. TypeScript modela as demonstrações. Canvas 2D, SVG, CSS e GSAP cuidam da apresentação e dos efeitos. Textos e mídias ficam em `src/content/`.

## Publicação e operação

O [GitFlow](docs/gitflow.md) usa tags anotadas na ponta da `main`. O [workflow de publicação](.github/workflows/deploy.yml) valida o site, empacota `dist/` numa imagem do Nginx, publica no GHCR e envia o digest à VPS OCI. O Docker Compose usa `IMAGE`, `VERSION` e `REVISION` em `/projects/project-cv/.env`. O helper preserva a versão anterior e verifica HTTPS após trocar o container. [Runbook de infraestrutura](infra/README.md)

O domínio raiz e o `www` usam o proxy Cloudflare em Full (strict) e Origin CA entre Cloudflare e Nginx. O `www` redireciona para `hiel.dev`, preservando caminho e consulta. O acesso pelo IP usa certificado Let’s Encrypt. Na VPS, `sudo diagnosis.sh` mostra os listeners locais, o estado do container, os certificados e os testes HTTPS internos e públicos.

## Descoberta

Cada versão de idioma tem URL canônica própria e links alternativos por idioma. O [sitemap](https://hiel.dev/sitemap.xml) lista as duas páginas e é anunciado no [robots.txt](https://hiel.dev/robots.txt).

## Projetos

- [Jogo em Java e libGDX](https://github.com/HielSaraiva/project-supernintendo-style-game)
- [ChronoAir](https://github.com/HielSaraiva/project-chronoair)
- [ReSource](https://github.com/HielSaraiva/project-re-source)
- [LinkedIn](https://www.linkedin.com/in/hielsaraiva/)

## Prévia interativa

Use Ctrl+K ou ⌘K para abrir o terminal. Os comandos têm uma lista fixa e não executam código. O modo recrutador resume o perfil. As arquiteturas permitem avançar por etapa ou acompanhar uma reprodução local. O site acompanha a preferência de movimento reduzido do sistema.

O servidor Astro verifica o cache dos repositórios públicos na inicialização e a cada 24 horas. O build faz a mesma verificação. Para atualizar imediatamente, use `npm run github`. A versão estática contém o retrato do último build. Nenhum visitante consulta a API do GitHub.

## Atualizar a carreira

Edite `src/content/career.ts`. Os exemplos comentados abaixo de `entries` estão prontos para copiar. Use `AAAA-MM` e escreva nomes comuns como texto simples. Campos traduzidos aceitam `{ pt: '...', en: '...' }`.

- **Troca de emprego.** Preencha o mês final do vínculo anterior em `end`. Adicione uma entrada `work` com empresa, cargo, início e `end: null`. O emprego aberto de início mais recente define o cargo da apresentação. Empregos paralelos podem continuar abertos.
- **Mestrado.** Adicione uma entrada `education` com instituição, curso, início e `end: null`. A formação aparece junto do emprego. Ao concluir, informe o mês final e revise o resumo, se houver.
- **Histórico.** Sem `end`, o evento é um marco pontual. O site ordena por início. O status é explícito, sem consulta ao relógio. Uma entrada com `end: null` aparece imediatamente como ativa.
- **Conteúdo.** Use `technologies` para competências, `summary` para o resumo e `paragraphs` para relatos. Revise o tempo verbal ao encerrar um cargo. A função `skillGroups` concentra categorias e links. O bloco `identity` contém contatos, disponibilidade e caminhos de currículo.
- **Currículos.** Os PDFs são documentos independentes. Substitua os dois arquivos em `public/cv` quando necessário. A alteração dos dados não reescreve os PDFs.

Confira as duas versões em `/pt/` e `/en/` com `npm run dev`. Valide com `npm run check`, `npm test` e `npm run build`. A versão publicada só muda após uma nova implantação.

## Estudos de caso e terminal

Os três estudos usam a rota `/[lang]/projetos/[slug]/`. Para revisar um deles, edite o arquivo correspondente em `src/content/projects/`. Os campos bilíngues seguem a ordem português e inglês. Cada decisão reúne os dois títulos, os dois textos e o caminho do arquivo no repositório.

- Mantenha `revision` no commit analisado. Ao trocar a revisão, confira os caminhos e números de linha em `paths`, na ordem dos nós de `Architecture.astro`. No ChronoAir, confira também o caminho da ação manual em `views.py`.
- A imagem de abertura vem de `public/media`. Os pontos do protótipo usam coordenadas percentuais sobre a foto em `BoardExplorer.astro`.
- As bancadas são simulações locais. Elas não publicam mensagens, acionam equipamentos nem reservam doações reais. O laboratório do jogo usa uma aproximação didática da mira e da colisão.
- Para testar o terminal, abra com Ctrl ou ⌘ + K e digite `help`. Experimente `cd chronoair`, `cd resource` e `cd jogo`. O histórico existe apenas em memória na página atual. `Ctrl + L` limpa a tela.
