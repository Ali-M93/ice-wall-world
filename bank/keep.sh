# keep.sh <bank.json> <the one before> : the branch mind-bank-data always holds exactly one commit, with the bank and the bank before it
set -e
D=$(mktemp -d); cp "$1" "$D/bank.json"; cp "$2" "$D/bank_before.json"
URL=$(git config --get remote.origin.url); AUTH=$(git config --get http.https://github.com/.extraheader || true)
cd "$D"; git init -q -b mind-bank-data; git config user.name "bank-bot"; git config user.email "actions@github.com"
[ -n "$AUTH" ] && git config http.https://github.com/.extraheader "$AUTH"
echo "بنك العقول. يكتبه bank.yml بعد كل جولة. الشرح بفرع claude/mind-bank، ملف bank/NOTES.md" > README.md
git add -A; git commit -qm "bank after round $(jq .round bank.json)"
for i in 1 2 3; do git push -q -f "$URL" mind-bank-data && exit 0; sleep 8; done; exit 1
