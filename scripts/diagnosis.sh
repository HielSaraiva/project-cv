#!/usr/bin/env bash
# Read-only snapshot of the Project CV VPS. Local listeners do not imply public reachability.
set -u
export LC_ALL=C.UTF-8
site_ip=147.15.57.137
domain=hiel.dev
root=/projects/project-cv
compose=$root/infra/compose.yaml
origin_ca=$root/tls/origin-ca.pem
started=$SECONDS
cyan='' purple='' green='' yellow='' red='' dim='' reset=''
if [[ -t 1 && ${TERM:-dumb} != dumb && ! ${NO_COLOR+x} ]]; then
  cyan=$'\e[1;36m'; purple=$'\e[1;35m'; green=$'\e[1;32m'
  yellow=$'\e[1;33m'; red=$'\e[1;31m'; dim=$'\e[2m'; reset=$'\e[0m'
fi

rule='──────────────────────────────────────────────────'
section() { printf '\n%s%s\n  %s\n%s%s\n' "$cyan" "$rule" "$1" "$rule" "$reset"; }
field() { printf '  %-28s %s\n' "$1" "$2"; }
status() {
  local color symbol
  case $1 in
    ok) color=$green; symbol=✓ ;;
    warn) color=$yellow; symbol='!' ;;
    *) color=$red; symbol=✗ ;;
  esac
  printf '  %s%s%s %s\n' "$color" "$symbol" "$reset" "$2"
}
bar() {
  local label=$1 used=$2 total=$3 percent filled empty color
  if (( total == 0 )); then field "$label" 'não configurado'; return; fi
  percent=$((100 * used / total))
  filled=$((30 * percent / 100))
  empty=$((30 - filled))
  color=$green
  if (( percent >= 90 )); then color=$red; elif (( percent >= 75 )); then color=$yellow; fi
  printf '  %-18s %s[' "$label" "$color"
  printf '%*s' "$filled" '' | tr ' ' '=' | sed 's/=/█/g'
  printf '%*s' "$empty" '' | tr ' ' '.' | sed 's/\./░/g'
  printf '] %s%%%s\n' "$percent" "$reset"
}
unit_status() {
  local state
  state=$(systemctl is-active "$1" 2>/dev/null) || true
  if [[ $state == active ]]; then status ok "$1 · $state"
  else status warn "$1 · ${state:-indisponível}"; fi
}
probe() {
  local host=$1 path=$2 expected=$3 scope=$4 result
  local options=()
  if [[ $scope == origem ]]; then
    options+=(--connect-to "$host:443:127.0.0.1:443")
    if [[ $host != "$site_ip" && -r $origin_ca ]]; then options+=(--cacert "$origin_ca"); fi
  fi
  if result=$(curl "${options[@]}" -sS --max-time 6 -o /dev/null -w '%{http_code}' "https://$host$path" 2>/dev/null) &&
      [[ $result == "$expected" ]]; then
    status ok "$host$path · HTTP $result · TLS válido"
  else
    status fail "$host$path · HTTP ${result:-000} · esperado $expected"
  fi
}
certificate() {
  local label=$1 cert=$2 expiry epoch days issuer names
  if ! expiry=$(openssl x509 -in "$cert" -noout -enddate 2>/dev/null); then
    status warn "$label · arquivo indisponível (verifique com sudo)"
    return
  fi
  expiry=${expiry#notAfter=}
  epoch=$(date -d "$expiry" +%s)
  days=$(((epoch - $(date +%s)) / 86400))
  if ! openssl x509 -in "$cert" -checkend 0 -noout >/dev/null; then
    status fail "$label · expirado"
  elif (( days < 7 )); then status warn "$label · expira em $days dia(s)"
  else status ok "$label · $days dias restantes"; fi
  issuer=$(openssl x509 -in "$cert" -noout -issuer)
  names=$(openssl x509 -in "$cert" -noout -ext subjectAltName 2>/dev/null | sed -n '2s/^ *//p')
  field '  Expira (UTC)' "$expiry"
  field '  Emissor' "${issuer#issuer=}"
  field '  SAN' "$names"
}

printf '%sProject CV — Diagnóstico da VPS%s\n%s%s · %s%s\n' \
  "$purple" "$reset" "$dim" "$(date '+%d/%m/%Y %T %Z')" "$(hostname)" "$reset"
section 'SISTEMA'
field 'Sistema operacional' "$(sed -n 's/^PRETTY_NAME="\(.*\)"$/\1/p' /etc/os-release)"
field 'Kernel' "$(uname -r)"
field 'Uptime' "$(uptime -p)"
field 'Carga (1/5/15 min)' "$(awk '{print $1 ", " $2 ", " $3}' /proc/loadavg)"
section 'MEMÓRIA'
read -r ram available swap swap_free < <(awk '
  /^MemTotal:/ {r=$2} /^MemAvailable:/ {a=$2} /^SwapTotal:/ {s=$2} /^SwapFree:/ {f=$2}
  END {print r+0,a+0,s+0,f+0}' /proc/meminfo)
bar RAM "$((ram-available))" "$ram"
field '  Total / usado / disponível' "$((ram/1024)) / $(((ram-available)/1024)) / $((available/1024)) MiB"
bar SWAP "$((swap-swap_free))" "$swap"
if (( swap > 0 )); then field '  Total / usado' "$((swap/1024)) / $(((swap-swap_free)/1024)) MiB"; fi
section 'CPU'
field 'Modelo' "$(lscpu | sed -n 's/^Model name:[[:space:]]*//p')"
field vCPUs "$(nproc)"
section 'DISCO'
for mount in / /boot /boot/efi; do
  [[ $mount == / ]] || mountpoint -q "$mount" || continue
  read -r device total used free < <(df -Pk "$mount" | awk 'NR==2 {print $1,$2,$3,$4}')
  bar "$mount" "$used" "$total"
  field '  Dispositivo' "$device"
  field '  Total / usado / livre' "$(numfmt --from-unit=1024 --to=iec "$total" "$used" "$free" | paste -sd/ -)"
done
section 'REDE'
field 'IP público configurado' "$site_ip"
field 'IPv4 locais' "$(ip -o -4 addr show scope global | awk '{print $2 ": " $4}' | paste -sd' ' -)"
for port in 22 80 443; do
  if [[ -n $(ss -Hlnt "sport = :$port") ]]; then status ok "Porta $port em escuta local"
  else status warn "Porta $port sem listener local"; fi
done
section 'FIREWALL'
if command -v ufw >/dev/null; then field UFW "$(ufw status 2>/dev/null | head -1)"
else status warn 'UFW não instalado'; fi
if command -v fail2ban-client >/dev/null; then unit_status fail2ban
else status warn 'Fail2ban não instalado'; fi
section 'SERVIÇOS DO SISTEMA'
for unit in ssh docker unattended-upgrades snap.certbot.renew.timer; do unit_status "$unit"; done
field 'Próxima renovação Certbot' "$(systemctl show snap.certbot.renew.timer -p NextElapseUSecRealtime --value 2>/dev/null)"
section 'CONTAINER DOCKER'
if [[ -r $root/.env && -r $compose ]]; then
  opts=(--env-file "$root/.env" -f "$compose")
  if container=$(docker compose "${opts[@]}" ps --all --quiet nginx 2>/dev/null) && [[ -n $container ]]; then
    state=$(docker inspect "$container" --format '{{.State.Status}} / {{if .State.Health}}{{.State.Health.Status}}{{else}}sem healthcheck{{end}}')
    if [[ $state == 'running / healthy' ]]; then status ok "Nginx · $state"; else status warn "Nginx · $state"; fi
    field 'Imagem' "$(docker inspect "$container" --format '{{.Config.Image}}')"
    field 'Versão' "$(docker inspect "$container" --format '{{index .Config.Labels "org.opencontainers.image.version"}}')"
    field 'Revisão' "$(docker inspect "$container" --format '{{index .Config.Labels "org.opencontainers.image.revision"}}')"
  else status warn 'Container indisponível; verifique com sudo'; fi
else status warn 'Compose ou .env indisponível'; fi
field 'Configuração Compose' "$compose"
section 'HTTPS NA ORIGEM'
for path in /pt/ /en/; do
  probe "$site_ip" "$path" 200 origem
  probe "$domain" "$path" 200 origem
done
probe "www.$domain" / 301 origem
section 'HTTPS PÚBLICO'
probe "$domain" /pt/ 200 publico
probe "$domain" /en/ 200 publico
probe "www.$domain" / 301 publico
section 'CERTIFICADOS'
certificate "Let's Encrypt · IP" "/etc/letsencrypt/live/$site_ip/fullchain.pem"
certificate 'Cloudflare Origin CA · domínio e www' "$root/tls/hiel.dev.pem"
printf '  %sO Origin CA é usado entre a Cloudflare e o Nginx.%s\n' "$dim" "$reset"
printf '\n%s%s%s\n  Diagnóstico concluído às %s · %ss\n' "$cyan" "$rule" "$reset" "$(date +%T)" "$((SECONDS-started))"
