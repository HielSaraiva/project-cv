# project-cv

Portfólio documental interativo de **Hiel Saraiva**, voltado a oportunidades em backend, IoT e sistemas embarcados. A experiência apresenta uma trajetória real, das primeiras experiências com computadores e robótica aos projetos desenvolvidos na faculdade.

## Proposta

A história avança pela rolagem, com ilustrações 2D próprias e atmosfera de exploração. Fotos, vídeos e pequenas demonstrações interativas aproximam o visitante das decisões de cada projeto.

- Origens, OBR e ingresso em Engenharia de Computação no IFCE Fortaleza, em 2023.1.
- Primeiro jogo em equipe: o raciocínio por trás de um projétil perseguidor.
- ChronoAir: hardware, firmware, backend, filas e comunicação MQTT.
- ReSource: do fluxo de doação à infraestrutura e operação.
- Este portfólio: o capítulo atual da trajetória.

O site terá português e inglês, alternância de idioma e a mesma história e interações no celular, com efeitos reduzidos. A música original de fundo tem um controle no cabeçalho. O contato será feito por links de e-mail e LinkedIn.

## Estado do projeto

A primeira versão apresenta cinco capítulos em português e inglês, com três experiências locais: um projétil que acompanha a nave, uma bancada ChronoAir e um fluxo de doação do ReSource. A ilustração da oficina é conceitual. Uma trilha instrumental original gerada com Sound acompanha a leitura. O navegador pode exigir uma primeira interação para liberar a reprodução, e o controle de som no cabeçalho guarda a preferência do visitante. Fotos e vídeos pessoais ficam para uma revisão posterior.

O formulário de contato e o domínio próprio ficam fora da primeira versão. As demonstrações serão simulações locais identificadas, sem conexão aos ambientes de produção dos projetos apresentados.

## Arquitetura

| Parte | Tecnologia e responsabilidade |
| --- | --- |
| Páginas e conteúdo | Astro, TypeScript, HTML semântico e CSS; build estático |
| Movimento | GSAP e ScrollTrigger sobre a rolagem nativa |
| Demonstrações | Canvas 2D, SVG e módulos TypeScript com estados verificáveis |
| Idiomas | Conteúdo PT/EN separado, com identificadores equivalentes por capítulo |
| Publicação | Nginx e Docker na instância dedicada da OCI |
| Acesso inicial | IP público com HTTPS e renovação automática do certificado |

Não haverá API, servidor de aplicação ou banco de dados nesta primeira versão. O papel de backend na equipe cobre lógica, modelagem e validações executadas no build ou no navegador.

## Desenvolvimento e publicação

O projeto segue [GitFlow e Conventional Commits](docs/gitflow.md). As instruções para agentes estão em [AGENTS.md](AGENTS.md).

`main` representa produção e `develop` concentra a integração. Trabalho novo usa `feature/*`; estabilização usa `release/*`; correções urgentes usam `hotfix/*`. Publicações são identificadas por tags `vX.Y.Z` associadas à `main`, após validação.

A infraestrutura e o ambiente `production` do GitHub Actions estão configurados. A publicação exige uma tag anotada de versão na ponta da `main` e o build das duas rotas. Credenciais pertencem a GitHub Actions Secrets e ao servidor.

Use Node.js 22.23.4 ou posterior. Para abrir a prévia local, execute:

```sh
npm ci
npm run dev
```

Abra `http://localhost:4321/pt/` ou `http://localhost:4321/en/`. Para rodar as verificações da CI:

```sh
npm run check
npm test
npm run build
```

O build estático fica em `dist/`. Antes da primeira publicação, verifique PT/EN, celular, teclado, movimento reduzido, mídias, HTTPS e retorno à versão anterior.

O deploy envia apenas o conteúdo estático de `dist/` para `/var/www/project-cv/releases/sha-<commit>`. A promoção troca atomicamente o link `current`, servido pelo Nginx no Docker; não há processo Node.js em produção. O pipeline confere as rotas PT/EN por HTTPS e restaura a versão anterior se a verificação falhar.

Para consultar o estado da VPS pelo terminal SSH, execute:

```sh
sudo /usr/local/bin/diagnosis.sh
```

O script de diagnóstico está versionado em [scripts/diagnosis.sh](scripts/diagnosis.sh). Ele consulta recursos, serviços, versão ativa, respostas HTTPS e validade do certificado, sem alterar a configuração. A instalação no servidor usa permissão `755`. Seu resumo não substitui a verificação externa de acesso público ou o teste de renovação do certificado.

## Projetos apresentados

- [Jogo em Java/libGDX](https://github.com/HielSaraiva/project-supernintendo-style-game)
- [ChronoAir](https://github.com/HielSaraiva/project-chronoair)
- [ReSource](https://github.com/HielSaraiva/project-re-source)
- [LinkedIn de Hiel Saraiva](https://www.linkedin.com/in/hielsaraiva/)

Os créditos de colaboradores e de materiais utilizados serão preservados. A inspiração visual não implica reutilização de arte ou música de terceiros.
