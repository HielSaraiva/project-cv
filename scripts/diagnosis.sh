#!/usr/bin/env bash
# Read-only operational summary. Listening ports do not imply public reachability.
set -u
site_ip=147.15.57.137
site_domain=hiel.dev
site_root=/projects/project-cv
compose=$site_root/infra/compose.yaml
started=$SECONDS
section() { printf '\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n%s\n' "$1"; }
bar() { awk -v used="$1" -v total="$2" 'BEGIN {p=total>0?100*used/total:0; n=int(p/5); printf "%5.1f%% [",p; for(i=0;i<20;i++)printf i<n?"█":"░"; printf "]"}'; }
service() { printf '%-28s %s\n' "$1" "$(systemctl is-active "$1" 2>/dev/null || true)"; }
printf 'Project CV — Diagnóstico da VPS\nData: %s · Host: %s\n' "$(date --iso-8601=seconds)" "$(hostname)"
section 'Sistema'
[ ! -r /etc/os-release ] || sed -n 's/^PRETTY_NAME=//p' /etc/os-release | tr -d '"'
printf 'Kernel: %s\n' "$(uname -r)"
uptime
section 'Memória'
read -r ram_total ram_available swap_total swap_free < <(awk '/^MemTotal:/{t=$2}/^MemAvailable:/{a=$2}/^SwapTotal:/{s=$2}/^SwapFree:/{f=$2}END{print t,a,s,f}' /proc/meminfo)
printf 'RAM  '; bar "$((ram_total-ram_available))" "$ram_total"
printf ' · total %.0f MiB · disponível %.0f MiB\n' "$((ram_total/1024))" "$((ram_available/1024))"
printf 'SWAP '; bar "$((swap_total-swap_free))" "$swap_total"
printf ' · total %.0f MiB · livre %.0f MiB\n' "$((swap_total/1024))" "$((swap_free/1024))"
section 'CPU'
lscpu | sed -n '/^Model name:/p;/^Architecture:/p'
printf 'vCPU disponíveis: %s\n' "$(nproc)"
section 'Discos'
for mount in / /boot /boot/efi; do
  if [ "$mount" = / ] || mountpoint -q "$mount"; then
    read -r size used avail < <(df -Pk "$mount" | awk 'NR==2{print $2,$3,$4}')
    printf '%-12s ' "$mount"; bar "$used" "$size"
    printf ' · total %s · usado %s · livre %s\n' "$(numfmt --from-unit=1024 --to=iec "$size")" "$(numfmt --from-unit=1024 --to=iec "$used")" "$(numfmt --from-unit=1024 --to=iec "$avail")"
  fi
done
section 'Rede'
printf 'IP público configurado: %s (não é descoberta externa)\n' "$site_ip"
ip -br addr show scope global
printf '\nPortas locais em escuta (não valida firewall/OCI):\n'
ss -lnt '( sport = :22 or sport = :80 or sport = :443 )'
section 'Firewall e proteção'
if command -v ufw >/dev/null; then ufw status; else printf 'ufw não instalado\n'; fi
if command -v fail2ban-client >/dev/null; then fail2ban-client status; else printf 'fail2ban não instalado\n'; fi
section 'Serviços systemd'
for unit in ssh docker unattended-upgrades snap.certbot.renew.timer; do service "$unit"; done
printf '\nPróxima renovação agendada:\n'
systemctl list-timers --all --no-pager '*certbot*'
section 'Containers e Nginx'
if command -v docker >/dev/null && [ -r "$compose" ]; then
  docker compose -f "$compose" ps
  docker compose -f "$compose" exec -T nginx nginx -t </dev/null
else printf 'Docker ou compose indisponível\n'; fi
section 'Versão ativa e HTTPS local'
printf 'Compose: %s\n' "$compose"
if [ -L "$site_root/current" ]; then
  printf 'Release: %s\n' "$(readlink -f "$site_root/current")"
  du -shL "$site_root/current" 2>/dev/null || true
else printf 'Nenhuma release ativa\n'; fi
for host in "$site_ip" "$site_domain"; do
  for locale in pt en; do
    curl --silent --show-error --max-time 8 --output /dev/null \
      --connect-to "$host:443:127.0.0.1:443" \
      --write-out "$host/$locale HTTP %{http_code} · TLS %{ssl_verify_result}\n" "https://$host/$locale/" || true
  done
done
section 'Certificados HTTPS'
for host in "$site_ip" "$site_domain"; do
  cert=/etc/letsencrypt/live/$host/fullchain.pem
  printf '\n%s\n' "$host"
  if [ -r "$cert" ]; then
    openssl x509 -in "$cert" -noout -issuer -dates -ext subjectAltName
    expiry=$(openssl x509 -in "$cert" -noout -enddate | cut -d= -f2-)
    epoch=$(date -d "$expiry" +%s)
    printf 'Dias restantes (aproximados): %s\n' "$(((epoch-$(date +%s))/86400))"
  else printf 'Certificado ausente ou ilegível; execute com sudo.\n'; fi
done
section 'Concluído'
printf 'Fim: %s · duração: %ss\n' "$(date --iso-8601=seconds)" "$((SECONDS-started))"
