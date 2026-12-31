# the page as it is released: build.sh OUT ; the bank of minds goes in (bank/build.py)
cd "$(dirname "$0")/../.." && python3 bank/build.py bank/r46.json "$1" enemies >/dev/null && node --check "$1/page.js" && node --check "$1/sim.js" && ls -la "$1" | awk '{print $5,$9}'
