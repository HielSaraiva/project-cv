# Implantação por imagem

O workflow de tag anotada `vX.Y.Z` na ponta da `main` executa check/test/build e publica a imagem Nginx com `dist/` em `ghcr.io/hielsaraiva/project-cv`. Tags de versão e `sha-COMMIT` identificam a imagem; a VPS recebe a referência imutável `@sha256:DIGEST`. O pacote GHCR deve ser público para permitir pull sem credenciais no servidor. Na primeira publicação, se o pacote nascer privado, torne-o público e repita o job de deploy. Não há fontes da aplicação ou Node.js no runtime.

## Arquivos na VPS

- `/projects/project-cv/.env`: `IMAGE`, `VERSION`, `REVISION`, sem segredos. O helper troca esse arquivo durante uma release validada.
- `infra/compose.yaml`: Compose ativo; `infra/compose.image.yaml`: candidata Docker instalada pelo operador.
- `infra/nginx/image.conf`: TLS/redirects e raiz `/usr/share/nginx/html` dentro da imagem.
- `tls/`: certificado Origin CA para apex/www, chave privada e trust `origin-ca.pem`; arquivos privados não entram no Git nem na imagem.
- `/etc/letsencrypt`: certificado público legado do IP, gerenciado pelo sistema.
- `deploy-history/`: backups de `.env` e Compose de cada tentativa; releases estáticas anteriores e `current` são preservados.

Antes da primeira tag de imagem, o operador instala `scripts/deploy-release.sh` como `/usr/local/lib/project-cv/deploy-image.sh`, root:root 755, e permite apenas esse helper ao usuário de deploy pelo sudoers. O diretório do projeto, configs e helper pertencem ao root. Não conceda acesso ao grupo Docker nem permita upload de scripts executáveis por CI como root.

O helper valida imagem/revisão, faz pull, testa Nginx com os certificados antes da troca e guarda o estado anterior. Se o healthcheck ou probes HTTPS locais PT/EN de IP/apex/www falharem, restaura `.env` e Compose anteriores e recria o container anterior. Probes da origem Cloudflare usam `tls/origin-ca.pem`; nunca desabilite validação TLS. Probes locais não substituem um smoke público através da Cloudflare.

## Operação

```sh
# Inspecionar a versão configurada e os containers
sudo cat /projects/project-cv/.env
sudo docker compose --env-file /projects/project-cv/.env -f /projects/project-cv/infra/compose.yaml ps
sudo /usr/local/bin/diagnosis.sh

# Publicar ou voltar a uma imagem/revisão conhecida, com as mesmas validações
sudo /usr/local/lib/project-cv/deploy-image.sh ghcr.io/hielsaraiva/project-cv@sha256:DIGEST vX.Y.Z COMMIT
```

Editar `.env` por si só não troca o container. Use o helper para aplicar alterações com validação e rollback. A configuração ativa não é substituída por upload arbitrário do Actions; atualizações de Compose/Nginx/helper são instaladas pelo operador antes da release que precisa delas. Não remova backups, imagens ou releases automaticamente sem uma política de retenção acordada.

O IP continua com Let's Encrypt; apex e www usam Origin CA atrás da Cloudflare Full (strict). O hostname www redireciona para apex preservando path/query. Cada subdomínio de outro projeto pode apontar para a VPS respectiva, com certificado válido na sua origem antes de habilitar proxy. Não há wildcard DNS implícito.
