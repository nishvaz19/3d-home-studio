#!/usr/bin/env sh
# One report: docker compose status and logs, plus the app's activity (undo) log.
#   ./diagnostics.sh [home-studio-log.txt]   collect (default: fetched from the running app)
#   CODE=<admin code> and API=http://host:port override what is found
#   ./diagnostics.sh replay [URL]            replay "3 BHK > Quote > Download"
#   ./diagnostics.sh watch URL               you click in a browser, every step is logged
cd "$(dirname "$0")" || exit 1
case "$1" in replay|watch)
  [ -d node_modules/@playwright ] || npm ci --no-audit --no-fund || exit 1
  npx playwright install chromium || exit 1
  exec node scripts/diagnose.mjs "$@";;
esac
app="$1"
mkdir -p diagnostics-logs
if [ -z "$app" ]; then
  code=${CODE:-$(sed -n 's/^ADMIN_CODE=//p' .env 2>/dev/null | tr -d '\r"')}
  app=diagnostics-logs/app-log.txt; rm -f "$app"
  CODE="$code" node -e '
    const [out]=process.argv.slice(1)
    ;(async()=>{for(const api of process.env.API?[process.env.API]:["http://127.0.0.1:3001","http://127.0.0.1:8080"]){try{
      const login=await fetch(api+"/api/login",{method:"POST",body:JSON.stringify({code:process.env.CODE})})
      if(!login.ok){console.log(api+": admin sign-in failed, HTTP "+login.status);continue}
      const {token}=await login.json(), r=await fetch(api+"/api/diagnostics",{headers:{authorization:"Bearer "+token}})
      if(!r.ok){console.log(api+": no log, HTTP "+r.status);continue}
      const all=await r.json();if(!all.length){console.log(api+": no device has sent a log yet");continue}
      require("fs").writeFileSync(out,all.map(x=>"--- "+x.user+" device, sent "+x.at+"\n"+x.log).join("\n\n"));return
    }catch(e){console.log(api+": not reachable")}}})()' "$app"
fi
out="diagnostics-logs/report-$(date +%Y%m%d-%H%M%S).txt"
# Hides passwords and sign-in codes, including the values kept in .env.
mask(){
  script='s#(postgres(ql)?://[^:/]+:)[^@]+@#\1***@#g'
  if [ -f .env ]; then
    for v in $(sed -nE 's/^[A-Z_]*(PASSWORD|CODE|SECRET|TOKEN|KEY)=([A-Za-z0-9_-]{4,}).*/\2/p' .env); do script="$script;s/$v/***/g"; done
  fi
  sed -E "$script"
}
run(){ printf '\n===== %s =====\n' "$*"; "$@" 2>&1 || echo "(command failed, exit $?)"; }
{
  echo "3D Home Studio report $(date)"
  run uname -a
  run docker version --format '{{.Server.Version}}'
  run docker compose ls --all
  run docker compose ps --all
  run docker compose logs --no-color --timestamps --tail 500
  printf '\n===== app activity log =====\n'
  if [ -f "$app" ]; then echo "file: $app"; cat "$app"
  else echo "NOT FOUND. Sign in on the app, repeat the problem, then run this again."; fi
} | mask > "$out"
[ -f "$app" ] || echo "Note: no activity log found. Sign in on the app, repeat the problem, then run again."
echo "Report written: $out"
