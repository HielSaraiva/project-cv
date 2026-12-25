#!/usr/bin/env bash
# Read-only health summary for the portfolio VPS.
set -u
site_ip=147.15.57.137
site_root=/var/www/project-cv
compose=/opt/project-cv/compose.yaml
cert=/etc/letsencrypt/live/$site_ip/fullchain.pem

section() { printf '\n%s\n' "$1"; }
system_status() { systemctl is-active "$1" 2>/dev/null || true; }

section 'VPS'
printf 'Host: %s\n' "$(hostname)"
if [ -r /etc/os-release ]; then sed -n 's/^PRETTY_NAME=//p' /etc/os-release | tr -d '"'; fi
uptime
printf 'Kernel: %s · CPU: %s\n' "$(uname -r)" "$(nproc)"
free -h
df -h / "$site_root" 2>/dev/null || df -h /
ip -br addr show scope global

section 'Serviços'
printf 'Docker: %s\n' "$(system_status docker)"
printf 'Certbot timer: %s\n' "$(system_status snap.certbot.renew.timer)"
systemctl list-timers --all --no-pager '*certbot*'
if command -v docker >/dev/null && [ -r "$compose" ]; then
  docker compose -f "$compose" ps
  docker compose -f "$compose" exec -T nginx nginx -t </dev/null
fi

section 'Site estático'
printf 'Configuração: %s\nPasta de versões: %s\n' "$compose" "$site_root/releases"
if [ -L "$site_root/current" ]; then
  printf 'Versão ativa: %s\n' "$(readlink -f "$site_root/current")"
  du -shL "$site_root/current" 2>/dev/null || true
else
  printf 'Nenhuma versão ativa em %s/current\n' "$site_root"
fi
for locale in pt en; do
  curl --silent --show-error --max-time 8 --output /dev/null \
    --connect-to "$site_ip:443:127.0.0.1:443" \
    --write-out "$locale HTTP %{http_code} · TLS %{ssl_verify_result}\n" "https://$site_ip/$locale/" || true
done

section 'Certificado HTTPS'
if [ -r "$cert" ]; then
  openssl x509 -in "$cert" -noout -issuer -dates -ext subjectAltName
else
  printf 'Certificado ilegível. Execute com sudo para ver a configuração e os serviços.\n'
fi
