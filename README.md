# project-cv

Portfólio documental interativo de **Hiel Saraiva**, voltado a oportunidades em backend, IoT e sistemas embarcados. A experiência apresenta uma trajetória real, das primeiras experiências com computadores e robótica aos projetos desenvolvidos na faculdade.

## Proposta

A história avança pela rolagem, com ilustrações 2D próprias e atmosfera de exploração. Fotos, vídeos e pequenas demonstrações interativas aproximam o visitante das decisões de cada projeto.

- Origens, OBR e ingresso em Engenharia de Computação no IFCE Fortaleza, em 2023.1.
- Primeiro jogo em equipe: o raciocínio por trás de um projétil perseguidor.
- ChronoAir: hardware, firmware, backend, filas e comunicação MQTT.
- ReSource: do fluxo de doação à infraestrutura e operação.
- Este portfólio: o capítulo atual da trajetória.

O site terá português e inglês, alternância de idioma e a mesma história e interações no celular, com efeitos reduzidos. Música original de fundo será opcional e controlada pelo visitante. O contato será feito por links de e-mail e LinkedIn.

## Estado do projeto

Este repositório está em preparação. A aplicação, as ilustrações e as demonstrações ainda serão implementadas. Os arquivos pessoais precisam ser recebidos e revisados; a trilha já gerada ainda precisa ser recuperada e validada. Não há versão de produção publicada por este repositório.

O formulário de contato e o domínio próprio ficam fora da primeira versão. As demonstrações serão simulações locais identificadas, sem conexão aos ambientes de produção dos projetos apresentados.

## Arquitetura planejada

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

A automação de produção depende de aplicação compilável, VPS preparada e configuração de acesso no GitHub. Criar uma tag no bootstrap não substitui esses requisitos. Credenciais pertencem a GitHub Actions Secrets e ao servidor, nunca ao código.

Comandos de instalação, desenvolvimento, build e testes serão documentados quando a base da aplicação estiver disponível. A publicação final deve verificar PT/EN, celular, teclado, movimento reduzido, mídias, HTTPS e retorno à versão anterior.

## Projetos apresentados

- [Jogo em Java/libGDX](https://github.com/HielSaraiva/project-supernintendo-style-game)
- [ChronoAir](https://github.com/HielSaraiva/project-chronoair)
- [ReSource](https://github.com/HielSaraiva/project-re-source)
- [LinkedIn de Hiel Saraiva](https://www.linkedin.com/in/hielsaraiva/)

Os créditos de colaboradores e de materiais utilizados serão preservados. A inspiração visual não implica reutilização de arte ou música de terceiros.
