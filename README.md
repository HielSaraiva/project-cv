# Project CV

Portfólio documental de Hiel Saraiva, graduado em Engenharia de Computação pelo IFCE e Analista de Sistemas Jr. A trajetória passa pelas olimpíadas, pelo primeiro jogo em equipe, pelo ChronoAir, pela experiência profissional e pelo ReSource. [Português](https://hiel.dev/pt/) · [English](https://hiel.dev/en/)

A história avança pela rolagem, com arte original em pixel art, fotos e vídeos. O site tem temas claro e escuro, trilha com controle no cabeçalho e navegação bilíngue que mantém o capítulo. Os três laboratórios são simulações locais para experimentar trajetórias, mensageria e reservas de estoque.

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
